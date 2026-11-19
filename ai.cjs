const { colorTags, maxDepth, responseFormat, treeMessages } = require('./prompts');

function validateTree(result, limit, context) {
  if (!Array.isArray(result?.nodes)) throw new Error('The AI returned an empty tree.');
  const known = new Map();
  function collect(items) {
    for (const item of items ?? []) {
      known.set(item.id, item);
      collect(item.children);
    }
  }
  collect(context?.nodes);
  const seen = new Set();
  const nodes = [];
  function visit(items, parent, depth) {
    if (items.length && depth > maxDepth) throw new Error('The AI returned a tree deeper than five levels.');
    for (const item of items) {
      if (nodes.length >= limit) throw new Error('The AI returned too many nodes. Try a narrower topic.');
      if (!item || typeof item.label !== 'string' || !item.label.trim() || item.label.length > 120 ||
          !['simple', 'rich', 'symbol', 'image', 'video'].includes(item.type) || !Array.isArray(item.children)) {
        throw new Error('The AI returned an invalid tree.');
      }
      if (item.id !== null && (typeof item.id !== 'string' || !known.has(item.id) || seen.has(item.id))) throw new Error('The AI returned an invalid node reference.');
      if (item.id) seen.add(item.id);
      if (['image', 'video'].includes(item.type) && !item.mediaUrl && known.get(item.id)?.type !== item.type) {
        throw new Error('The AI returned media without a URL.');
      }
      if (item.mediaUrl != null) {
        let url;
        try { url = new URL(item.mediaUrl); } catch { throw new Error('The AI returned an invalid media URL.'); }
        if (url.protocol !== 'https:' || item.mediaUrl.length > 4000) throw new Error('The AI returned an invalid media URL.');
      }
      if (item.type === 'rich' && item.body !== null && (typeof item.body !== 'string' || item.body.length > 500)) {
        throw new Error('The AI returned invalid note text.');
      }
      if (item.tag !== null && !colorTags.includes(item.tag)) throw new Error('The AI returned an invalid color tag.');
      if (!Array.isArray(item.sources) || item.sources.length > 10 || item.sources.some(url => {
        try { return typeof url !== 'string' || url.length > 2000 || !['http:', 'https:'].includes(new URL(url).protocol); }
        catch { return true; }
      })) throw new Error('The AI returned invalid source links.');
      const index = nodes.length;
      nodes.push({ id: item.id, label: item.label.trim(), parent, type: item.type, tag: item.tag, sources: item.sources, mediaUrl: item.mediaUrl, body: item.body, symbol: item.symbol });
      visit(item.children, index, depth + 1);
    }
  }
  visit(result.nodes, null, 1);
  return nodes;
}

async function generateTree(key, topic, available, context, mode = context ? 'editor' : 'generator') {
  if (!['generator', 'editor'].includes(mode)) throw new Error('Invalid AI mode.');
  if (mode === 'generator') context = undefined;
  if (mode === 'editor' && !context) throw new Error('Node editor requires the current subtree.');
  if (typeof topic !== 'string' || !topic.trim() || topic.length > 500 ||
      !Number.isInteger(available) || available <= 0) throw new Error('Enter a topic and make sure the map has room for more nodes.');
  if (context !== undefined && (!context || typeof context.root?.label !== 'string' ||
      !Array.isArray(context.nodes) || JSON.stringify(context).length > 2000000)) throw new Error('Invalid subtree context.');
  const limit = Math.min(available, Math.max(60, context?.count ?? 0));
  let response;
  try {
    response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        store: false,
        input: treeMessages(topic.trim(), limit, context, mode),
        tools: [{ type: 'web_search' }],
        include: ['web_search_call.action.sources'],
        text: { format: { type: 'json_schema', ...responseFormat.json_schema } },
        max_output_tokens: 10000
      }),
      signal: AbortSignal.timeout(120000)
    });
  } catch {
    throw new Error('Could not reach OpenAI or the request timed out. Try again.');
  }
  if (response.status === 401) throw new Error('OpenAI rejected the API key. Update it in Settings.');
  if (response.status === 429) throw new Error('OpenAI reported a rate or quota limit. Check your API account and try again.');
  if (!response.ok) throw new Error('OpenAI could not complete the request (HTTP ' + response.status + ').');
  const result = await response.json();
  const contents = (result.output ?? []).filter(item => item.type === 'message').flatMap(item => item.content ?? []);
  const text = contents.filter(item => item.type === 'output_text').map(item => item.text).join('');
  if (result.status !== 'completed' || contents.some(item => item.type === 'refusal') || !text) {
    throw new Error('The AI did not return a complete tree. Try a narrower topic.');
  }
  const tree = JSON.parse(text);
  const sourceURLs = [...new Set([
    ...contents.flatMap(item => (item.annotations ?? []).filter(a => a.type === 'url_citation').map(a => a.url)),
    ...(result.output ?? []).filter(item => item.type === 'web_search_call')
      .flatMap(item => (item.action?.sources ?? []).map(source => source.url))
  ].filter(url => typeof url === 'string' && /^https?:\/\//.test(url)))].slice(0, 10);
  function cleanSource(value) {
    if (typeof value !== 'string') return null;
    const raw = value.trim().replace(/^<|>$/g, '');
    const markdown = /^\[[^\]]*\]\((https?:\/\/[^\s]+)\)$/.exec(raw);
    try {
      const url = new URL(markdown ? markdown[1] : raw);
      if (!['http:', 'https:'].includes(url.protocol) || url.href.length > 2000 || url.username || url.password) return null;
      return url.href;
    } catch { return null; }
  }
  function resolveSources(items) {
    for (const item of items ?? []) {
      const supplied = Array.isArray(item.sources) ? item.sources : [];
      const cleaned = supplied.map(cleanSource).filter(Boolean);
      const unresolved = supplied.some(value => typeof value === 'string' &&
        (value.includes('turn') || value.includes('cite')));
      item.sources = [...new Set([...cleaned, ...(unresolved ? sourceURLs.map(cleanSource).filter(Boolean) : [])])].slice(0, 10);
      resolveSources(item.children);
    }
  }
  resolveSources(tree.nodes);
  function resolveMedia(items) {
    for (const item of items ?? []) {
      if (item.mediaUrl) {
        let url = cleanSource(item.mediaUrl);
        if (!url && item.type === 'video') {
          const candidates = [...item.sources, ...sourceURLs];
          url = candidates.find(value => require('./video').parseVideo(value));
        }
        if (url) item.mediaUrl = url.replace(/^http:/, 'https:');
      }
      resolveMedia(item.children);
    }
  }
  resolveMedia(tree.nodes);
  return validateTree(tree, limit, context);
}
module.exports = { generateTree, validateTree };
