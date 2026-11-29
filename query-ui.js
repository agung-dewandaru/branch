const queryDialog = $('query-dialog');
const queryLog = $('query-chat-log');
const queryTabs = [...queryDialog.querySelectorAll('[role="tab"]')];
let querying = false;

function selectQueryTab(tab) {
  for (const button of queryTabs) {
    const active = button === tab;
    button.setAttribute('aria-selected', active);
    button.tabIndex = active ? 0 : -1;
    $(button.getAttribute('aria-controls')).hidden = !active;
  }
  queryLog.scrollTop = queryLog.scrollHeight;
}
for (const tab of queryTabs) {
  tab.onclick = () => selectQueryTab(tab);
  tab.onkeydown = event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    const next = event.key === 'Home' ? queryTabs[0] : event.key === 'End' ? queryTabs.at(-1)
      : queryTabs.find(button => button !== tab);
    event.preventDefault();
    selectQueryTab(next);
    next.focus();
  };
}
function appendQueryMessage({ role, text }) {
  const bubble = document.createElement('div');
  bubble.className = 'query-message';
  bubble.dataset.role = role;
  const speaker = document.createElement('strong');
  speaker.textContent = role === 'user' ? 'You' : 'AI';
  const body = document.createElement('p');
  body.textContent = text;
  bubble.append(speaker, body);
  queryLog.append(bubble);
  queryLog.scrollTop = queryLog.scrollHeight;
  return bubble;
}

function querySnapshot() {
  const automatic = ['green','amber','violet','rose'];
  const root = map.nodes[0];
  const branches = children(root.id);
  function displayedColor(item) {
    if (item.tag && item.tag !== 'default') return item.tag;
    if (item.parent === null) return 'default';
    let top = item;
    while (top.parent !== root.id) top = map.nodes.find(node => node.id === top.parent);
    return automatic[branches.findIndex(node => node.id === top.id) % automatic.length];
  }
  return {
    root: root.id,
    nodes: map.nodes.map(item => ({
      id:item.id,parent:item.parent,label:item.label,type:nodeType(item),
      text:item.rich ? plainText(item.rich) : '',
      tag:item.tag ?? 'default',displayedColor:displayedColor(item),
      collapsed:item.collapsed ?? false
    })),
    connectors:map.connectors ?? [],
    selected:[...selectedNodes]
  };
}
function saveQueryDescription() {
  const description = $('query-description').value.trim();
  if (description !== (map.queryDescription ?? '')) {
    commit(() => { map.queryDescription = description; });
  }
}
function openAIQuery() {
  if (busy || querying || document.querySelector('dialog[open]')) return;
  $('query-description').value = map.queryDescription ?? '';
  $('query-text').value = '';
  $('query-status').textContent = '';
  $('query-steps').replaceChildren();
  selectQueryTab(queryTabs[0]);
  queryLog.replaceChildren();
  for (const message of map.queryHistory ?? []) appendQueryMessage(message);
  queryDialog.showModal();
  queryLog.scrollTop = queryLog.scrollHeight;
  $('query-text').focus();
}
function closeAIQuery() {
  if (querying) return;
  saveQueryDescription();
  queryDialog.close();
  reveal();
}
$('query-close').onclick = closeAIQuery;
queryDialog.oncancel = event => {
  event.preventDefault();
  closeAIQuery();
};
function lockQuery(enabled) {
  querying = enabled;
  for (const control of queryDialog.querySelectorAll('textarea,button')) control.disabled = enabled;
}

function planQueryChanges(plan, conversation) {
  if (!plan || !Array.isArray(plan.operations) || plan.operations.length>30) throw Error('The query returned an invalid operation plan.');
  const draft = structuredClone(map);
  let selection = [...selectedNodes];
  const aliases = new Map();
  const resolve = id => aliases.get(id) ?? id;
  const find = id => draft.nodes.find(item => item.id === id);
  const descendantsOf = id => {
    const ids = new Set([id]);
    for (const parent of ids) for (const item of draft.nodes) if (item.parent === parent) ids.add(item.id);
    return ids;
  };
  for (const operation of plan.operations) {
    if (!['select','delete','collapse','create','color'].includes(operation.action) ||
        !Array.isArray(operation.ids) || !Array.isArray(operation.nodes)) throw Error('Unsupported query operation.');
    const ids = [...new Set(operation.ids.map(resolve))];
    if (ids.some(id => typeof id !== 'string' || !find(id))) throw Error('The query referenced a missing node.');
    if (operation.action === 'select') {
      selection = ids;
      for (const id of ids) {
        let item = find(id);
        while (item.parent !== null) {
          item = find(item.parent);
          delete item.collapsed;
        }
      }
    }
    if (operation.action === 'delete') {
      if (ids.includes(draft.nodes[0].id)) throw Error('AI Query cannot delete the document root.');
      const removed = new Set(ids.flatMap(id => [...descendantsOf(id)]));
      draft.nodes = draft.nodes.filter(item => !removed.has(item.id));
      removeMarkedNodes(draft, removed);
      if (draft.connectors) draft.connectors = draft.connectors.filter(([a,b]) => !removed.has(a) && !removed.has(b));
      selection = selection.filter(id => !removed.has(id));
    }
    if (operation.action === 'collapse') {
      for (const id of ids) if (draft.nodes.some(item => item.parent === id)) find(id).collapsed = true;
    }
    if (operation.action === 'color') {
      if (!Object.hasOwn(tags, operation.color)) throw Error('The query returned an unknown color.');
      for (const id of ids) {
        if (operation.color === 'default') delete find(id).tag;
        else find(id).tag = operation.color;
      }
    }
    if (operation.action === 'create') {
      const created = [];
      for (const spec of operation.nodes) {
        if (typeof spec.key !== 'string' || !spec.key || aliases.has(spec.key) || find(spec.key) ||
            typeof spec.label !== 'string' || !spec.label.trim() || spec.label.length>120 ||
            !['simple','rich','symbol'].includes(spec.type)) throw Error('The query returned invalid new nodes.');
        const parent = resolve(spec.parent);
        if (!find(parent)) throw Error('A new node has an unknown parent.');
        if (draft.nodes.length >= 500) throw Error('The query would exceed the 500-node limit.');
        const item = node(crypto.randomUUID(),parent,spec.label.trim());
        item.type = spec.type;
        if (spec.type === 'rich') {
          if (typeof spec.body !== 'string' || spec.body.length>500) throw Error('Invalid note content.');
          const body = document.createElement('div');
          body.textContent = spec.body;
          item.rich = body.innerHTML.replace(/\n/g,'<br>');
        }
        if (spec.type === 'symbol') {
          if (!Object.hasOwn(symbols,spec.symbol)) throw Error('Unknown node symbol.');
          item.symbol = spec.symbol;
        }
        aliases.set(spec.key,item.id);
        delete find(parent).collapsed;
        draft.nodes.push(item);
        created.push(item.id);
      }
      if (created.length) selection = created;
    }
  }
  draft.queryDescription = $('query-description').value.trim();
  draft.queryHistory = conversation;
  // Validate the entire result before changing the live map.
  const checked = parse(JSON.stringify({version:1,...draft}));
  const visible = id => {
    let item = checked.nodes.find(node => node.id === id);
    if (!item) return false;
    while (item.parent !== null) {
      item = checked.nodes.find(node => node.id === item.parent);
      if (item.collapsed) return false;
    }
    return true;
  };
  selection = selection.filter(visible);
  return { map:checked, selection };
}

async function runAIQuery(learnOnly) {
  if (querying) return;
  const question = $('query-text').value.trim();
  if (!learnOnly && !question) return $('query-status').textContent = 'Enter a query first.';
  const snapshot = querySnapshot();
  const history = map.queryHistory ?? [];
  const userMessage = { role: 'user', text: question };
  const pendingBubble = learnOnly ? null : appendQueryMessage(userMessage);
  if (!learnOnly) $('query-text').value = '';
  lockQuery(true);
  $('query-steps').replaceChildren();
  const unsubscribe=window.branch.onQueryProgress(progress=>{
    if(progress.steps) {
      $('query-steps').replaceChildren(...progress.steps.map(text=>{
        const row=document.createElement('li');
        row.textContent=text;
        return row;
      }));
    }
    if(progress.index!==undefined) {
      for(const [index,row] of Array.from($('query-steps').children).entries()) {
        row.classList.toggle('query-step-active',index===progress.index);
      }
      if(progress.count!==undefined) {
        const row=$('query-steps').children[progress.index];
        if(row) row.textContent=row.textContent.replace(/ · \d+ matches$/,'')+' · '+progress.count+' matches';
      }
    }
    $('query-status').textContent=progress.stage;
  });
  try {
    let description = $('query-description').value.trim();
    if (learnOnly || !description) {
      $('query-status').textContent = 'Learning the document structure…';
      const learned = await window.branch.aiQuery(snapshot,description,'',true);
      description = learned.description;
      $('query-description').value = description;
      if (learnOnly) {
        saveQueryDescription();
        $('query-status').textContent = 'Description learned. You can edit it before running a query.';
        return;
      }
    }
    $('query-status').textContent = 'Preparing a reply…';
    const plan = await window.branch.aiQuery(snapshot,description,question,false,history);
    if (/^(?:please\s+)?(?:select|highlight|find)\b/i.test(question) &&
        plan.operations.some(operation=>operation.action!=='select')) {
      throw Error('A selection query returned a modifying operation. Rephrase and try again.');
    }
    const reply = { role: 'assistant', text: plan.message.trim() || 'Query applied.' };
    const result = planQueryChanges(plan, [...history, userMessage, reply]);
    commit(() => {
      map = result.map;
      if (plan.operations.length) {
        selected = result.selection.at(-1) ?? map.nodes[0].id;
        selectedNodes = new Set(result.selection.length ? result.selection : [selected]);
        selectionAnchor = selected;
        pending = null;
        connectorSource = null;
      }
    });
    appendQueryMessage(reply);
    $('query-status').textContent = '';
    status(reply.text.split('\n')[0].slice(0, 180));
  } catch (error) {
    if (pendingBubble) {
      pendingBubble.remove();
      $('query-text').value = question;
    }
    $('query-status').textContent = error.message.replace(/^Error invoking remote method '[^']+': Error: /,'');
  } finally {
    unsubscribe();
    lockQuery(false);
    $(learnOnly ? 'query-learn' : 'query-text').focus();
  }
}
$('query-learn').onclick = () => runAIQuery(true);
$('query-compose').onsubmit = event => {
  event.preventDefault();
  runAIQuery(false);
};
