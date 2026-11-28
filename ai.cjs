const { selectImageSources } = require('./media-selection.cjs');
const { maxNoteLength, colorTags, maxDepth, treeResponseFormat, treeMessages, generationDepths } = require('./prompts');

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
          !['simple', 'rich', 'symbol', 'image', 'video', 'file'].includes(item.type) || !Array.isArray(item.children)) {
        throw new Error('The AI returned an invalid tree.');
      }
      if (item.id !== null && (typeof item.id !== 'string' || !known.has(item.id) || seen.has(item.id))) throw new Error('The AI returned an invalid node reference.');
      if (item.id) seen.add(item.id);
      if (item.type === 'file' && known.get(item.id)?.type !== 'file') throw new Error('The AI cannot create file attachments.');
      if (['image', 'video'].includes(item.type) && !item.mediaUrl && known.get(item.id)?.type !== item.type) {
        throw new Error('The AI returned media without a URL.');
      }
      if (item.mediaUrl != null) {
        let url;
        try { url = new URL(item.mediaUrl); } catch { throw new Error('The AI returned an invalid media URL.'); }
        if (url.protocol !== 'https:' || item.mediaUrl.length > 4000) throw new Error('The AI returned an invalid media URL.');
      }
      if (item.type === 'rich' && item.body !== null && (typeof item.body !== 'string' || Array.from(item.body).length > maxNoteLength)) {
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

async function generateTree(key, topic, available, context, mode = context ? 'editor' : 'generator', depth) {
  if (!['generator', 'editor'].includes(mode)) throw new Error('Invalid AI mode.');
  if (depth !== undefined && (mode !== 'generator' || !Object.hasOwn(generationDepths, depth))) {
    throw new Error('Invalid generation depth.');
  }
  if (mode === 'editor' && !context) throw new Error('Node editor requires the current subtree.');
  if (typeof topic !== 'string' || !topic.trim() || topic.length > 500 ||
      !Number.isInteger(available) || available <= 0) throw new Error('Enter a topic and make sure the map has room for more nodes.');
  if (context !== undefined && (!context || !Array.isArray(context.nodes) || JSON.stringify(context).length > 2000000 ||
      (mode === 'editor' ? typeof context.root?.label !== 'string'
        : typeof context.root !== 'string' || typeof context.target !== 'string' || !Array.isArray(context.connectors)))) {
    throw new Error('Invalid or oversized tree context. Try sending only the topic.');
  }
  const limit = Math.min(available, Math.max(60, mode === 'editor' ? context.count ?? 0 : 0));
  let response;
  try {
    response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { Authorization: 'Bearer ' + key, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'gpt-4.1-mini',
        store: false,
        input: treeMessages(topic.trim(), limit, context, mode, depth),
        tools: [{ type: 'web_search' }],
        ...(depth==='in-depth'&&/picture|photo|image|video|youtube|vimeo|gambar|foto/i.test(topic)?{tool_choice:'required'}:{}),
        include: ['web_search_call.action.sources'],
        text: { format: { type: 'json_schema', ...treeResponseFormat(depth, mode) } },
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
    let raw = value.trim().replace(/^<|>$/g, '');
    while(raw.startsWith('(')&&raw.endsWith(')'))raw=raw.slice(1,-1).trim();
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
      if(item.type==='image'&&item.mediaUrl) {
        const choices=selectImageSources(cleanSource(item.mediaUrl),cleaned.length?cleaned:unresolved?sourceURLs.map(cleanSource).filter(Boolean):[],item.label);
        item.sources=[...new Set([...choices,...(cleaned.length===1?cleaned:[])])].slice(0,10);
        if(choices.length)item.mediaUrl=choices[0];
      }else item.sources = [...new Set([...cleaned, ...(unresolved ? sourceURLs.map(cleanSource).filter(Boolean) : [])])].slice(0, 10);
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
  const nodes = validateTree(tree, limit, mode === 'editor' ? context : undefined);
  if (depth !== undefined && !nodes.length) throw new Error('The AI returned no nodes. Try a more specific topic.');
  if (depth === 'shallow' && nodes.some(node =>
    node.parent !== null || node.type !== 'simple' || node.body !== null || node.sources.length || node.mediaUrl !== null)) {
    throw new Error('The AI did not return labels only for Shallow depth. Try again.');
  }
  if (depth === 'medium' && nodes.some(node =>
    node.parent !== null || node.type !== 'rich' || !node.body?.trim() || node.mediaUrl !== null)) {
    throw new Error('The AI did not return flat notes for Medium depth. Try again.');
  }
  return nodes;
}
module.exports = { generateTree, validateTree };
