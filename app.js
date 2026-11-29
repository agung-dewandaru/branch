const $ = (id) => document.getElementById(id);
const mac = navigator.platform.includes('Mac');
const modifier = mac ? '⌘' : 'Ctrl';
let shortcuts = structuredClone(keymap);
function shortcutLabel(action) {
  return shortcuts[action][0].replace('Mod', modifier).replace('Meta', '⌘');
}
function updateShortcutLabels() {
  $('move-key').textContent = modifier + '+Shift';
  for (const button of document.querySelectorAll('[data-action]')) {
    button.querySelector('kbd').textContent = shortcutLabel(button.dataset.action);
  }
  for (const action of ['undo', 'redo']) {
    $(action + '-button-key').textContent = shortcutLabel(action);
  }
  for (const action of ['undo', 'find', 'fit']) {
    $(action + '-key').textContent = shortcutLabel(action);
  }
}
function eventBinding(event) {
  const key = event.key === ' ' ? 'Space' : event.key.length === 1 ? event.key.toUpperCase() : event.key;
  return [
    event.ctrlKey && 'Ctrl', event.metaKey && 'Meta',
    event.altKey && 'Alt', event.shiftKey && 'Shift', key
  ].filter(Boolean).join('+');
}
const normalizedBinding = (binding) => binding.replace('Mod', mac ? 'Meta' : 'Ctrl').toLowerCase();
function matchesShortcut(event, action) {
  const binding = eventBinding(event).toLowerCase();
  return shortcuts[action].some((value) => normalizedBinding(value) === binding);
}
updateShortcutLabels();

const palettes = [
  ['#e2efdf', '#a6c0a3'], ['#f8e8cd', '#d4b485'],
  ['#e5e8f7', '#aeb9d9'], ['#f7e3e3', '#d2a7ac']
];
const tags = {
  default: ['Automatic branch color', '#fffefa', '#b9c0b5'],
  green: ['Sage', '#dcebd9', '#76a075'],
  amber: ['Amber', '#fae8c9', '#c38c43'],
  blue: ['Blue', '#dce9fa', '#7197c8'],
  rose: ['Rose', '#f8dfe4', '#bd7e8a'],
  violet: ['Violet', '#eae2f6', '#a086bf'],
  teal: ['Teal', '#d5efea', '#69a99b'],
  gray: ['Slate', '#e6ebee', '#8898a2']
};
const symbols = {
  star: ['★', 'Star'], check: ['✓', 'Check'], flag: ['⚑', 'Flag'], heart: ['♥︎', 'Heart'],
  sun: ['☀︎', 'Sun'], cloud: ['☁︎', 'Cloud'], moon: ['☾', 'Moon'], lightning: ['⚡︎', 'Lightning'],
  music: ['♫', 'Music'], pencil: ['✎', 'Pencil'], mail: ['✉︎', 'Mail'], warning: ['⚠︎', 'Warning'],
  diamond: ['◆', 'Diamond'], circle: ['●', 'Circle'], flower: ['✿', 'Flower'], sparkle: ['✦', 'Sparkle'],
  arrow: ['➜', 'Arrow'], target: ['◎', 'Target'], plus: ['✚', 'Plus'], gear: ['⚙︎', 'Gear'],
  question: ['?', 'Question'], information: ['ℹ︎', 'Information', 'help info'],
  cross: ['✕', 'Cross', 'close cancel'], minus: ['−', 'Minus', 'subtract'],
  pause: ['Ⅱ', 'Pause', 'media'], play: ['▶︎', 'Play', 'media start'],
  stop: ['■', 'Stop', 'media'], record: ['⏺︎', 'Record', 'media'],
  refresh: ['↻', 'Refresh', 'reload repeat'], undo: ['↶', 'Undo', 'back'],
  redo: ['↷', 'Redo', 'forward'], hourglass: ['⌛︎', 'Hourglass', 'time wait deadline'],
  clock: ['◷', 'Clock', 'time schedule'], calendar: ['▦', 'Calendar', 'date grid schedule'],
  task: ['☑︎', 'Checked box', 'task done complete'], checkbox: ['☐', 'Empty checkbox', 'task todo'],
  bookmark: ['⚐', 'Outline flag', 'bookmark marker'], pin: ['⌖', 'Position marker', 'location pin map'],
  link: ['∞', 'Infinity', 'link loop'], anchor: ['⚓︎', 'Anchor', 'ship navigation'],
  search: ['⌕', 'Search', 'find magnify'], command: ['⌘', 'Command', 'keyboard shortcut'],
  keyboard: ['⌨︎', 'Keyboard', 'typing input'], phone: ['☎︎', 'Telephone', 'call contact'],
  letter: ['✍︎', 'Writing hand', 'write note'], scissors: ['✂︎', 'Scissors', 'cut'],
  plane: ['✈︎', 'Airplane', 'flight travel'], rail: ['⛟', 'Truck', 'shipping transport'],
  marker: ['⚲', 'Circle marker', 'pin symbol'], sail: ['⛵︎', 'Sailboat', 'sea travel'],
  mountain: ['⛰︎', 'Mountain', 'nature travel'], tent: ['⛺︎', 'Tent', 'camping travel'],
  umbrella: ['☂︎', 'Umbrella', 'weather rain'], snow: ['❄︎', 'Snowflake', 'weather winter'],
  comet: ['☄︎', 'Comet', 'space astronomy'], eclipse: ['◐', 'Half moon', 'phase space'],
  sprout: ['❧', 'Leaf', 'plant growth nature'], clover: ['☘︎', 'Shamrock', 'plant luck'],
  atom: ['⚛︎', 'Atom', 'science physics'], flask: ['⚗︎', 'Alembic', 'science laboratory chemistry'],
  recycle: ['♻︎', 'Recycle', 'environment reuse'], bio: ['☣︎', 'Biohazard', 'warning safety'],
  radiation: ['☢︎', 'Radiation', 'warning nuclear'], tools: ['⚒︎', 'Tools', 'build hammer work'],
  pick: ['⛏︎', 'Pickaxe', 'tools work'], sword: ['⚔︎', 'Crossed swords', 'game challenge'],
  scales: ['⚖︎', 'Balance scales', 'law justice compare'], queen: ['♛', 'Queen', 'chess crown strategy'],
  king: ['♚', 'King', 'chess strategy'], knight: ['♞', 'Knight', 'chess horse strategy'],
  rook: ['♜', 'Rook', 'chess tower'], pawn: ['♟︎', 'Pawn', 'chess strategy'],
  spade: ['♠︎', 'Spade suit', 'cards'], club: ['♣︎', 'Club suit', 'cards'],
  heartSuit: ['♡', 'Outline heart', 'love cards'], diamondSuit: ['♢', 'Outline diamond', 'cards'],
  diceOne: ['⚀', 'Dice one', 'game random'], diceTwo: ['⚁', 'Dice two', 'game random'],
  diceThree: ['⚂', 'Dice three', 'game random'], diceFour: ['⚃', 'Dice four', 'game random'],
  diceFive: ['⚄', 'Dice five', 'game random'], diceSix: ['⚅', 'Dice six', 'game random'],
  smile: ['☺︎', 'Smile', 'face happy'], frown: ['☹︎', 'Frown', 'face sad'],
  peace: ['☮︎', 'Peace'], hands: ['✌︎', 'Victory hand', 'peace win'],
  coffee: ['☕︎', 'Coffee', 'drink break tea'], sunOutline: ['☼', 'Sunburst', 'weather bright'],
  north: ['↑', 'Up arrow', 'direction north'], south: ['↓', 'Down arrow', 'direction south'],
  east: ['→', 'Right arrow', 'direction east'], west: ['←', 'Left arrow', 'direction west'],
  northeast: ['↗', 'Up-right arrow', 'direction growth'], southwest: ['↙', 'Down-left arrow', 'direction'],
  swap: ['⇄', 'Swap arrows', 'exchange'], return: ['↵', 'Return arrow', 'enter'],
  triangle: ['▲', 'Triangle', 'shape'], square: ['□', 'Outline square', 'shape'],
  ring: ['○', 'Outline circle', 'shape'], bullseye: ['◉', 'Bullseye', 'target goal'],
  hexagon: ['⬡', 'Hexagon', 'shape'], starOutline: ['☆', 'Outline star', 'favorite rating'],
  grid: ['▥', 'Columns', 'table grid'], stack: ['▤', 'Rows', 'table list'],
  chart: ['▴', 'Increase', 'chart growth trend'], decrease: ['▾', 'Decrease', 'chart down trend'],
  percent: ['%', 'Percent', 'math discount'], dollar: ['$', 'Dollar', 'money currency'],
  euro: ['€', 'Euro', 'money currency'], yen: ['¥', 'Yen', 'money currency'],
  pound: ['£', 'Pound', 'money currency'], section: ['§', 'Section', 'document law'],
  pilcrow: ['¶', 'Paragraph', 'document text'], copyright: ['©︎', 'Copyright', 'legal'],
  checkDouble: ['✔︎', 'Heavy check', 'done complete'], sparkleOutline: ['✧', 'Outline sparkle', 'star'],
  asterisk: ['✱', 'Asterisk', 'mark footnote'], notes: ['♪', 'Music note', 'audio sound']
};
const symbolColors = {
  default: ['Automatic', 'currentColor'], green: ['Forest', '#3b7657'],
  blue: ['Blue', '#3269b3'], amber: ['Amber', '#a46a12'], rose: ['Rose', '#b13e63'],
  violet: ['Violet', '#7946a2'], teal: ['Teal', '#167b7a'], gray: ['Slate', '#566572']
};
const insertSymbolDialog = $('insert-symbol-dialog');
const insertSymbolSearch = $('insert-symbol-search');
const insertSymbolError = $('insert-symbol-error');
for (const [id, [glyph, name, keywords = '']] of Object.entries(symbols)) {
  const choice = document.createElement('label');
  choice.dataset.search = (name + ' ' + glyph + ' ' + keywords).toLowerCase();
  const input = document.createElement('input');
  input.type = 'radio';
  input.name = 'symbol';
  input.value = id;
  input.setAttribute('aria-label', name);
  const preview = document.createElement('span');
  preview.textContent = glyph;
  preview.title = name;
  preview.setAttribute('aria-hidden', 'true');
  choice.append(input, preview);
  $('symbol-options').append(choice);
  const insert = document.createElement('button');
  insert.type = 'button';
  insert.className = 'symbol-glyph';
  insert.textContent = glyph;
  insert.title = name;
  insert.setAttribute('aria-label', name);
  insert.dataset.search = choice.dataset.search;
  insert.onclick = () => {
    const field = $('label');
    const { selectionStart, selectionEnd } = field;
    if (field.value.length - (selectionEnd - selectionStart) + glyph.length > field.maxLength) {
      insertSymbolError.textContent = 'The node name can contain up to ' + field.maxLength + ' characters.';
      insertSymbolError.hidden = false;
      return;
    }
    field.setRangeText(glyph, selectionStart, selectionEnd, 'end');
    insertSymbolDialog.close();
    field.focus();
  };
  $('insert-symbol-options').append(insert);
}
function filterSymbols(prefix = '') {
  const query = $(prefix + 'symbol-search').value.trim().toLowerCase();
  const terms = query.split(/\s+/);
  let hasMatch = false;
  for (const choice of $(prefix + 'symbol-options').children) {
    choice.hidden = !terms.every((term) => choice.dataset.search.includes(term));
    hasMatch ||= !choice.hidden;
  }
  $(prefix + 'symbol-empty').hidden = hasMatch;
}
$('symbol-search').oninput = () => filterSymbols();
insertSymbolSearch.oninput = () => filterSymbols('insert-');
$('insert-symbol').onclick = () => {
  insertSymbolSearch.value = '';
  insertSymbolError.hidden = true;
  filterSymbols('insert-');
  insertSymbolDialog.showModal();
};
$('symbol-search').onkeydown = (event) => {
  if (event.key === 'Enter' && !event.isComposing) event.preventDefault();
};
for (const [id, [name]] of Object.entries(symbolColors)) $('symbol-color').add(new Option(name, id));
$('symbol-color').onchange = () => {
  $('symbol-options').style.setProperty('--symbol-color', symbolColors[$('symbol-color').value][1]);
};
const fonts = {
  default: ['App default', 'inherit'],
  arial: ['Arial', 'Arial, sans-serif'],
  georgia: ['Georgia', 'Georgia, serif'],
  verdana: ['Verdana', 'Verdana, sans-serif'],
  times: ['Times New Roman', '"Times New Roman", serif'],
  courier: ['Courier New', '"Courier New", monospace']
};
const minFont = 12;
const maxFont = 32;
const richLimit = 3000;
const allowedMarkup = new Set(['B', 'STRONG', 'I', 'EM', 'U', 'BR', 'DIV', 'P', 'UL', 'OL', 'LI']);
function sanitizeRich(markup) {
  const input = document.createElement('template');
  input.innerHTML = markup;
  const output = document.createElement('div');
  function copy(source, target) {
    for (const child of source.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) {
        target.append(document.createTextNode(child.textContent));
      } else if (child.nodeType === Node.ELEMENT_NODE && !['SCRIPT', 'STYLE', 'TEMPLATE'].includes(child.tagName)) {
        if (allowedMarkup.has(child.tagName)) {
          const element = document.createElement(child.tagName);
          if (['DIV', 'P', 'LI'].includes(child.tagName)) {
            const alignment = child.style.textAlign || child.getAttribute('align');
            if (['left', 'right', 'justify'].includes(alignment)) element.style.textAlign = alignment;
          }
          copy(child, element);
          target.append(element);
        } else copy(child, target);
      }
    }
  }
  copy(input.content, output);
  return output.innerHTML;
}
function plainText(markup) {
  const text = document.createElement('template');
  text.innerHTML = markup.replace(/<\/?(?:br|div|p|ul|ol|li)>/gi, ' ');
  return text.content.textContent.replace(/\s+/g, ' ').trim();
}
const layouts = ['balanced', 'right', 'down', 'radial', 'packed-radial', 'packed-balanced'];
const node = (id, parent, label) => ({ id, parent, label, dx: 0, dy: 0 });
let map = {
  layout: 'balanced',
  nodes: [
    node('root', null, 'Welcome to Branch3'),
    node('create', 'root', 'Create and edit'),
    node('navigate', 'root', 'Explore your map'),
    node('style', 'root', 'Make it yours'),
    node('files', 'root', 'Save and share'),
    node('ai', 'root', 'Explore AI features'),
    node('add-child', 'create', 'Add child · ' + shortcutLabel('child')),
    node('edit-label', 'create', 'Edit node · ' + shortcutLabel('edit')),
    node('pan', 'navigate', 'Drag the background to pan'),
    node('fit', 'navigate', 'Fit map · ' + shortcutLabel('fit')),
    node('color', 'style', 'Choose a color in the sidebar'),
    node('types', 'style', 'Try Rich Text, Symbol or Image tabs'),
    node('save-map', 'files', 'Save locally · ' + shortcutLabel('save')),
    node('export-map', 'files', 'Export your map as PDF'),
    node('ai-key', 'ai', 'Add your API key in Settings → AI'),
    node('ai-generate', 'ai', 'Generate a topic tree in AI Assistant'),
    node('ai-query', 'ai', 'Learn and query your map · ' + shortcutLabel('aiQuery')),
    node('ai-extract', 'ai', 'Extract slides or papers in the File tab')
  ]
};

let selected = 'root';
let nodeHistory = [];
let nodeHistoryIndex = -1;
let cutClipboard = null;
let selectedNodes = new Set(['root']);
let selectionAnchor = 'root';
let pending = null;
let connectorSource = null;
let relationsVisible = false;
let relationSelection = new Set();
let relationSelectionOwner;
let relationSelectionVersion;
let file = null;
let clean = JSON.stringify(map);
let undo = [];
let redo = [];
let scale = 1;
let width, height;
let positions = new Map();
let doodling = false;
let drawing = null;
let erasing = false;
let erasePass = null;
const inkPointLimit = 20000;
const maxInkCoordinate = 10000000;
let matches = [];
let matchIndex = -1;
let busy = false;

const current = () => map.nodes.find(({ id }) => id === selected);
const dirty = () => JSON.stringify(map) !== clean;
const status = (message) => { $('status').textContent = message; };
const mapNodeLimit = 8000;
const children = (id) => map.nodes.filter((item) => item.parent === id);
function descendants(id) {
  const result = new Set([id]);
  for (const parent of result) {
    for (const child of children(parent)) result.add(child.id);
  }
  return result;
}
let autosaveEnabled = true;
let autosaveTimer;
let autosaveInFlight = Promise.resolve();
let documentVersion = 0;
function scheduleAutosave() {
  clearTimeout(autosaveTimer);
  if (!autosaveEnabled || !file) return;
  autosaveTimer = setTimeout(runAutosave, 250);
}
async function runAutosave() {
  if (!autosaveEnabled || !file || !dirty()) return;
  if (busy) return scheduleAutosave();
  rememberView(false);
  const target = file;
  const version = documentVersion;
  const snapshot = JSON.stringify(map);
  const content = JSON.stringify({ version: 1, ...map }, null, 2);
  autosaveInFlight = autosaveInFlight.catch(() => {}).then(async () => {
    if (!autosaveEnabled || target !== file || version !== documentVersion) return;
    try {
      await window.branch.save(content, target, false);
      if (target === file && version === documentVersion) {
        clean = snapshot;
        $('document').textContent = map.nodes[0].label + (dirty() ? ' •' : '');
        if (!dirty()) status('Autosaved.');
      }
    } catch {
      status('Autosave failed. Your changes are still in memory. Use Save to retry.');
    }
  });
  await autosaveInFlight;
}
let viewSaveTimer;
let restoringView = false;
function rememberView(schedule = true) {
  clearTimeout(viewSaveTimer);
  if (restoringView) return;
  const viewport = $('viewport');
  const view = { zoom: scale, x: viewport.scrollLeft, y: viewport.scrollTop };
  if (JSON.stringify(view) === JSON.stringify(map.view)) return;
  map.view = view;
  $('document').textContent = map.nodes[0].label + (dirty() ? ' •' : '');
  if (schedule) scheduleAutosave();
}
function scheduleViewSave() {
  if (restoringView) return;
  clearTimeout(viewSaveTimer);
  viewSaveTimer = setTimeout(rememberView, 160);
}
function commit(change) {
  rememberView(false);
  undo.push({ map: structuredClone(map), selected, selection: [...selectedNodes], anchor: selectionAnchor });
  if (undo.length > 100) undo.shift();
  redo = [];
  change();
  render();
  scheduleAutosave();
}
function restore(from, to) {
  if (!from.length) return;
  to.push({ map, selected, selection: [...selectedNodes], anchor: selectionAnchor });
  const snapshot = from.pop();
  ({ map, selected } = snapshot);
  selectedNodes = new Set(snapshot.selection ?? [selected]);
  selectionAnchor = snapshot.anchor ?? selected;
  pending = null;
  connectorSource = null;
  render();
  reveal();
  scheduleAutosave();
}

const nodeTypes = ['simple', 'rich', 'symbol', 'image', 'video', 'file', 'math', 'lookup'];
const mathOperators = ['+', '*', '/', '-', 'AVG', 'MIN', 'MAX'];
function calculateMathNodes(nodes) {
  const operands = new Map();
  for (const item of nodes) {
    if (!operands.has(item.parent)) operands.set(item.parent, []);
    operands.get(item.parent).push(item);
  }
  const results = new Map();
  const extrema = new Map();
  function value(item) {
    if (nodeType(item) !== 'math') {
      const label = item.label.trim();
      return /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(label) ? Number(label) : NaN;
    }
    if (results.has(item.id)) return results.get(item.id);
    const values = (operands.get(item.id) ?? []).map(value);
    let result = NaN;
    if (values.length && values.every(Number.isFinite)) {
      if (item.operator === 'MIN' || item.operator === 'MAX') {
        result = item.operator === 'MIN' ? Math.min(...values) : Math.max(...values);
        extrema.set(item.id, operands.get(item.id).filter((_, index) => values[index] === result).map(child => child.id));
      } else if (item.operator === 'AVG') {
        const sum = values.reduce((a, b) => a + b, 0);
        if (Number.isFinite(sum)) result = sum / values.length;
        else {
          const magnitude = Math.max(...values.map(Math.abs));
          result = (values.reduce((a, b) => a + b / magnitude, 0) / values.length) * magnitude;
        }
      } else result = values.reduce((a, b) => {
        switch (item.operator) {
          case '+': return a + b;
          case '*': return a * b;
          case '/': return a / b;
          case '-': return a - b;
        }
      });
    }
    results.set(item.id, result);
    return result;
  }
  for (const item of nodes) if (nodeType(item) === 'math') value(item);
  return { results, extrema };
}
function formatMathValue(value) {
  return Number.isFinite(value) ? value.toPrecision(15).replace(/(\.\d*?[1-9])0+(?=e|$)|\.0+(?=e|$)/g, '$1') : 'ERR';
}
function nodeType(item) {
  return item.type ?? (item.rich !== undefined ? 'rich' : item.symbol !== undefined ? 'symbol' : 'simple');
}
const numberingSystems = ['roman', 'arabic', 'letter'];
function formatChildNumber(number, system) {
  if (system === 'letter') {
    let letters = '';
    while (number > 0) {
      number--;
      letters = String.fromCharCode(65 + number % 26) + letters;
      number = Math.floor(number / 26);
    }
    return letters;
  }
  if (system === 'roman') {
    let roman = '';
    for (const [value, glyph] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']]) {
      roman += glyph.repeat(Math.floor(number / value));
      number %= value;
    }
    return roman;
  }
  return String(number);
}
function numberedNodeLabel(item) {
  const system = map.nodes.find(node => node.id === item.parent)?.childNumbering;
  if (!system) return item.label;
  const index = children(item.parent).findIndex(node => node.id === item.id);
  return formatChildNumber(index + 1, system) + '. ' + item.label;
}
function nodeElement(item, color, mathValue) {
  const type = nodeType(item);
  const displayLabel = numberedNodeLabel(item);
  const [fill, border] = item.tag ? tags[item.tag].slice(1) : palettes[Math.max(0, color)];
  const element = document.createElement('div');
  element.className = 'node';
  element.classList.toggle('root', item.parent === null);
  element.classList.toggle('tagged', Boolean(item.tag));
  element.classList.toggle('rich', type === 'rich');
  element.setAttribute('role', 'button');
  element.setAttribute('aria-label', displayLabel);
  element.dataset.node = item.id;
  element.style.setProperty('--fill', fill);
  element.style.setProperty('--border', border);
  element.style.setProperty('--node-font', fonts[item.font ?? 'default'][1]);
  element.style.setProperty('--node-size', (item.fontSize ?? 14) + 'px');
  if (type === 'file') {
    const open = document.createElement('button');
    open.type = 'button';
    open.className = 'file-open';
    open.dataset.importFile = item.fileImport.file;
    open.title=item.fileImport.file.endsWith('.branch')?'Open linked map':item.fileImport.name;
    const icon = document.createElement('span');
    icon.textContent = '▤';
    icon.className = 'file-icon';
    const extension = document.createElement('span');
    extension.textContent = item.fileImport.name.split('.').at(-1).toUpperCase();
    open.append(icon, extension);
    open.setAttribute('aria-label', 'Open ' + item.fileImport.name);
    const label = document.createElement('span');
    label.textContent = displayLabel;
    element.append(open,label);
  } else if (type === 'video') {
    element.classList.add('video-node');
    const preview = document.createElement('button');
    preview.className = 'video-play';
    preview.type = 'button';
    preview.dataset.videoUrl = item.video.url;
    preview.setAttribute('aria-label', 'Play ' + item.label);
    if (item.video.thumbnail) {
      const image = document.createElement('img');
      image.src = item.video.thumbnail;
      image.alt = '';
      preview.append(image);
    }
    const play = document.createElement('span');
    play.textContent = '▶';
    preview.append(play);
    const label = document.createElement('span');
    label.textContent = displayLabel;
    element.append(preview, label);
  } else if (type === 'image') {
    element.classList.add('image-node');
    const picture = document.createElement('img');
    picture.src = item.image.data;
    picture.width = item.image.width;
    picture.height = item.image.height;
    picture.alt = '';
    const label = document.createElement('span');
    label.textContent = displayLabel;
    element.append(picture, label);
  } else if (type === 'symbol') {
    const line = document.createElement('span');
    line.className = 'symbol-line';
    const icon = document.createElement('span');
    icon.className = 'symbol-glyph';
    icon.textContent = symbols[item.symbol][0];
    icon.style.setProperty('--symbol-color', symbolColors[item.symbolColor ?? 'default'][1]);
    icon.setAttribute('aria-hidden', 'true');
    const label = document.createElement('span');
    label.textContent = displayLabel;
    line.append(icon, label);
    element.append(line);
  } else if (type === 'math') {
    const caption = document.createElement('span');
    caption.textContent = displayLabel;
    const result = document.createElement('strong');
    result.className = 'math-result';
    result.textContent = (item.label === item.operator ? '= ' : item.operator + ' = ') +
      formatMathValue(mathValue);
    element.append(caption, result);
    element.setAttribute('aria-label', displayLabel + ' ' + result.textContent);
  } else if (type === 'simple' || type === 'lookup') element.textContent = displayLabel;
  else {
    const title = document.createElement('span');
    title.className = 'node-title';
    title.textContent = displayLabel;
    const body = document.createElement('div');
    body.className = 'rich-content';
    body.innerHTML = item.rich ?? '';
    element.append(title, body);
  }
  if (item.sources?.length) {
    const sources = document.createElement('span');
    sources.className = 'node-sources';
    item.sources.forEach((url, index) => {
      const link = document.createElement('button');
      link.type = 'button';
      link.className = 'source-link';
      link.dataset.sourceUrl = url;
      link.textContent = '[' + (index + 1) + ']';
      link.title = url;
      sources.append(link);
    });
    element.append(sources);
  }
  const childCount = item.collapsed ? children(item.id).length : 0;
  if (childCount) {
    const dots = document.createElement('span');
    dots.className = 'collapsed-dots';
    dots.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < childCount; i++) dots.append(document.createElement('span'));
    element.append(dots);
    element.setAttribute('aria-label', element.getAttribute('aria-label') + ', ' + childCount + ' collapsed children');
  }
  return element;
}
function radialSectors(root, visible, visibleChildren, colorCount) {
  const weights = new Map();
  for (let i = visible.length - 1; i >= 0; i--) {
    const item = visible[i];
    weights.set(item.id, visibleChildren(item).reduce((sum, child) => sum + weights.get(child.id), 0) || 1);
  }
  const turn = 2 * Math.PI;
  const levels = [[{ item: root, start: -Math.PI / 2 - Math.PI, angle: 0, sweep: turn, color: -1, dx: root.dx, dy: root.dy }]];
  for (let depth = 0; depth < levels.length; depth++) {
    const next = [];
    for (const parent of levels[depth]) {
      let start = parent.start;
      for (const [index, item] of visibleChildren(parent.item).entries()) {
        const sweep = parent.sweep * weights.get(item.id) / weights.get(parent.item.id);
        next.push({ item, start, sweep, angle: start + sweep / 2,
          color: depth === 0 ? index % colorCount : parent.color,
          dx: parent.dx + item.dx, dy: parent.dy + item.dy });
        start += sweep;
      }
    }
    if (next.length) levels.push(next);
  }
  return levels;
}
function placeRadial(levels, sizes) {
  const turn = 2 * Math.PI;
  let radius = 0;
  let previousDiameter = 0;
  return levels.flatMap((level, depth) => {
    const maxDiameter = Math.max(...level.map(({ item }) => sizes.get(item.id).w));
    if (depth) radius += (previousDiameter + maxDiameter) / 2 + 48;
    if (level.length > 1) {
      for (const [index, entry] of level.entries()) {
        const next = level[(index + 1) % level.length];
        const separation = next.angle + (index === level.length - 1 ? turn : 0) - entry.angle;
        const chord = 2 * Math.sin(separation / 2);
        radius = Math.max(radius, (maxDiameter + 24) / chord);
      }
    }
    previousDiameter = maxDiameter;
    return level.map(({ item, angle, color, dx, dy }) => ({
      item, color, x: radius * Math.cos(angle) + dx, y: radius * Math.sin(angle) + dy,
      ...sizes.get(item.id)
    }));
  });
}
function placePackedRadial(levels, sizes) {
  const gap = 14;
  const cellSize = Math.max(...[...sizes.values()].map(size => size.w)) + gap;
  const cells = new Map();
  const placed = new Map();
  const cellKey = (x, y) => x + ',' + y;

  function fits(x, y, width) {
    const column = Math.floor(x / cellSize), row = Math.floor(y / cellSize);
    for (let dy = -1; dy <= 1; dy++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (const neighbor of cells.get(cellKey(column + dx, row + dy)) ?? []) {
          if (Math.hypot(x - neighbor.x, y - neighbor.y) < (width + neighbor.w) / 2 + gap) return false;
        }
      }
    }
    return true;
  }

  for (const level of levels) {
    for (const { item, angle, color } of level) {
      const size = sizes.get(item.id);
      const parent = placed.get(item.parent);
      const originX = (parent?.x ?? 0) + item.dx;
      const originY = (parent?.y ?? 0) + item.dy;
      let x = originX, y = originY;
      if (parent) {
        // Try the preferred outward angle first, then sweep both sides for nearby free space.
        const step = Math.max(12, size.w / 4);
        let found = false;
        const start = (parent.w + size.w) / 2 + gap;
        for (let distance = start; !found; distance += step) {
          const samples = Math.min(180, Math.max(24, Math.ceil(2 * Math.PI * distance / step)));
          for (let i = 0; i < samples; i++) {
            const offset = Math.ceil(i / 2) * (i % 2 ? 1 : -1);
            const bearing = angle + offset * 2 * Math.PI / samples;
            x = originX + distance * Math.cos(bearing);
            y = originY + distance * Math.sin(bearing);
            if (fits(x, y, size.w)) {
              found = true;
              break;
            }
          }
        }
      }
      const entry = { item, color, x, y, ...size };
      placed.set(item.id, entry);
      const key = cellKey(Math.floor(x / cellSize), Math.floor(y / cellSize));
      if (!cells.has(key)) cells.set(key, []);
      cells.get(key).push(entry);
    }
  }
  return [...placed.values()];
}
function placePackedBalanced(root, visible, sizes, visibleChildren, colorCount) {
  const gap = 24;
  const branchGap = 48;
  const subtrees = new Map();
  function grid(items) {
    if (!items.length) return { width: 0, height: 0, tiles: [] };
    const columns = Math.ceil(Math.sqrt(items.length));
    const widths = Array(columns).fill(0);
    const heights = Array(Math.ceil(items.length / columns)).fill(0);
    const tiles = items.map((item, index) => {
      const row = Math.floor(index / columns), column = index % columns;
      const box = subtrees.get(item.id);
      widths[column] = Math.max(widths[column], box.width);
      heights[row] = Math.max(heights[row], box.height);
      return { item, column, row };
    });
    let width = 0, height = 0;
    const lefts = widths.map(value => { const left = width; width += value + gap; return left; });
    const tops = heights.map(value => { const top = height; height += value + gap; return top; });
    return { width: width - gap, height: height - gap, tiles: tiles.map(({ item, row, column }) => ({
      item, left: lefts[column], center: tops[row] + heights[row] / 2
    })) };
  }
  // Size the child subtrees first so each grid cell has room for its whole branch.
  for (let index = visible.length - 1; index > 0; index--) {
    const item = visible[index];
    const { w, h } = sizes.get(item.id);
    const childrenGrid = grid(visibleChildren(item));
    subtrees.set(item.id, {
      width: w + (childrenGrid.tiles.length ? branchGap + childrenGrid.width : 0),
      height: Math.max(h, childrenGrid.height),
      grid: childrenGrid
    });
  }
  const first = visibleChildren(root);
  const colors = new Map(first.map((item, index) => [item.id, index % colorCount]));
  const placed = [{ item: root, x: root.dx, y: root.dy, color: -1, ...sizes.get(root.id) }];
  function placeGrid(group, parent, side) {
    const left = parent.w / 2 + branchGap;
    for (const tile of group.tiles) {
      const { item } = tile;
      const size = sizes.get(item.id);
      placed.push({
        item, side, ...size,
        color: colors.get(item.id) ?? parent.color,
        x: parent.x + side * (left + tile.left + size.w / 2) + item.dx,
        y: parent.y + tile.center - group.height / 2 + item.dy
      });
    }
  }
  placeGrid(grid(first.filter((_, index) => index % 2 === 0)), placed[0], 1);
  placeGrid(grid(first.filter((_, index) => index % 2 === 1)), placed[0], -1);
  for (let index = 1; index < placed.length; index++) {
    const parent = placed[index];
    placeGrid(subtrees.get(parent.item.id).grid, parent, parent.side);
  }
  return placed;
}
function geometry() {
  const { results, extrema } = calculateMathNodes(map.nodes);
  const vertical = map.layout === 'down';
  const radial = map.layout === 'radial' || map.layout === 'packed-radial';
  const root = map.nodes[0];
  const visible = [root];
  const childLists = new Map();
  for (const item of map.nodes) {
    if (!childLists.has(item.parent)) childLists.set(item.parent, []);
    childLists.get(item.parent).push(item);
  }
  const visibleChildren = (item) => item.collapsed ? [] : childLists.get(item.id) ?? [];
  for (const item of visible) visible.push(...visibleChildren(item));
  const elements = visible.map((item) => {
    const element = nodeElement(item, 0, results.get(item.id));
    const w = nodeType(item) === 'video' ? 290 : nodeType(item) === 'image' ? 226 : nodeType(item) === 'rich' ? 260 : item.parent === null ? (radial ? 144 : 180) : (radial ? 104 : 156);
    element.classList.add('node-measure');
    element.style.width = w + 'px';
    return { item, element, w };
  });
  const measure = document.createElement('div');
  measure.append(...elements.map(({ element }) => element));
  document.body.append(measure);
  const sizes = new Map(elements.map(({ item, element, w }) => {
    const h = Math.max(48, Math.ceil(element.getBoundingClientRect().height));
    const result = { w, h, mathValue: results.get(item.id), mathWinners: extrema.get(item.id) };
    if (radial) {
      const diameter = Math.ceil(Math.hypot(w, h));
      const padding = getComputedStyle(element);
      result.w = result.h = diameter;
      result.radialPadding = [
        (diameter - h) / 2 + parseFloat(padding.paddingTop),
        (diameter - w) / 2 + parseFloat(padding.paddingRight),
        (diameter - h) / 2 + parseFloat(padding.paddingBottom),
        (diameter - w) / 2 + parseFloat(padding.paddingLeft)
      ].map(px => px + 'px').join(' ');
    }
    return [item.id, result];
  }));
  measure.remove();
  let placed;
  if (radial) {
    const sectors = radialSectors(root, visible, visibleChildren, palettes.length);
    placed = map.layout === 'packed-radial' ? placePackedRadial(sectors, sizes) : placeRadial(sectors, sizes);
  } else if (map.layout === 'packed-balanced') {
    placed = placePackedBalanced(root, visible, sizes, visibleChildren, palettes.length);
  } else {
    const horizontalGap = Math.max(...elements.map(({ w }) => w)) + 48;
    const levelHeights = [];
    function measureLevels(item, depth) {
      levelHeights[depth] = Math.max(levelHeights[depth] ?? 0, sizes.get(item.id).h);
      for (const child of visibleChildren(item)) measureLevels(child, depth + 1);
    }
    measureLevels(root, 0);
    const levelCenters = [0];
    for (let depth = 1; depth < levelHeights.length; depth++) {
      levelCenters.push(levelCenters[depth - 1] + (levelHeights[depth - 1] + levelHeights[depth]) / 2 + 55);
    }
    placed = [{ item: root, x: root.dx, y: root.dy, color: -1, ...sizes.get(root.id) }];
    const spans = new Map();
    function span(item) {
      if (!spans.has(item.id)) {
        const { w, h } = sizes.get(item.id);
        spans.set(item.id, Math.max((vertical ? w : h) + 24, visibleChildren(item).reduce((sum, child) => sum + span(child), 0)));
      }
      return spans.get(item.id);
    }
    function place(item, depth, center, side, color, ox, oy) {
      const x = ox + item.dx;
      const y = oy + item.dy;
      placed.push({ item, x: x + (vertical ? center : side * depth * horizontalGap),
        y: y + (vertical ? levelCenters[depth] : center), color, ...sizes.get(item.id) });
      placeGroup(visibleChildren(item), depth + 1, center, side, color, x, y);
    }
    const first = visibleChildren(root);
    function placeGroup(group, depth, center, side, color, ox, oy) {
      let cursor = center - group.reduce((sum, item) => sum + span(item), 0) / 2;
      for (const item of group) {
        const extent = span(item);
        place(item, depth, cursor + extent / 2, side, color ?? first.indexOf(item) % palettes.length, ox, oy);
        cursor += extent;
      }
    }
    const left = map.layout === 'balanced' ? first.filter((_, i) => i % 2) : [];
    placeGroup(first.filter((item) => !left.includes(item)), 1, 0, 1, null, root.dx, root.dy);
    placeGroup(left, 1, 0, -1, null, root.dx, root.dy);
  }
  let minX = Math.min(...placed.map(({ x, w }) => x - w / 2));
  let minY = Math.min(...placed.map(({ y, h }) => y - h / 2));
  let maxX = Math.max(...placed.map(({ x, w }) => x + w / 2));
  let maxY = Math.max(...placed.map(({ y, h }) => y + h / 2));
  for (const stroke of map.doodles ?? []) {
    const radius = stroke.width / 2;
    for (const [x, y] of stroke.points) {
      minX = Math.min(minX, root.dx + x - radius);
      minY = Math.min(minY, root.dy + y - radius);
      maxX = Math.max(maxX, root.dx + x + radius);
      maxY = Math.max(maxY, root.dy + y + radius);
    }
  }
  width = Math.ceil(maxX - minX + 40);
  height = Math.ceil(maxY - minY + 40);
  return new Map(placed.map((entry) => [entry.item.id, { ...entry, x: entry.x - minX + 20, y: entry.y - minY + 20 }]));
}
function sizeDiagram() {
  const diagram = $('diagram');
  const viewport = $('viewport');
  const spaceWidth = viewport.clientWidth + width * scale;
  const spaceHeight = viewport.clientHeight + height * scale;
  Object.assign($('space').style, { width: spaceWidth + 'px', height: spaceHeight + 'px' });
  Object.assign(diagram.style, { left: (spaceWidth - width * scale) / 2 + 'px',
    top: (spaceHeight - height * scale) / 2 + 'px', transform: 'scale(' + scale + ')' });
  $('zoom').textContent = Math.round(scale * 100) + '%';
  scheduleViewSave();
}
let layoutAnimationVersion = 0;
const layoutGhosts = new Set();
function captureLayout() {
  const nodes = new Map();
  for (const element of $('diagram').querySelectorAll('[data-node]')) {
    nodes.set(element.dataset.node, { element: element.cloneNode(true), bounds: element.getBoundingClientRect() });
  }
  return nodes;
}
function animateLayout(previous) {
  const version = ++layoutAnimationVersion;
  for (const ghost of layoutGhosts) ghost.remove();
  layoutGhosts.clear();
  if (!previous.size || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  requestAnimationFrame(() => {
    if (version !== layoutAnimationVersion) return;
    const duration = 280;
    const timing = { duration, easing: 'cubic-bezier(.22,.7,.25,1)' };
    const live = new Map(Array.from($('diagram').querySelectorAll('[data-node]'),
      element => [element.dataset.node, element]));
    for (const [id, element] of live) {
      const bounds = element.getBoundingClientRect();
      const before = previous.get(id)?.bounds;
      if (before) {
        element.animate([
          { transformOrigin: 'top left', transform: 'translate(' + (before.left - bounds.left) / scale + 'px,' +
            (before.top - bounds.top) / scale + 'px) scale(' + before.width / bounds.width + ',' + before.height / bounds.height + ')' },
          { transformOrigin: 'top left', transform: 'none' }
        ], timing);
      } else {
        element.animate([{ opacity: 0, transform: 'scale(.65)' }, { opacity: 1, transform: 'scale(1)' }], timing);
      }
    }
    for (const [id, { element, bounds }] of previous) {
      if (live.has(id)) continue;
      element.removeAttribute('data-node');
      element.classList.add('layout-ghost');
      element.style.cssText += ';position:fixed;left:' + bounds.left + 'px;top:' + bounds.top +
        'px;width:' + bounds.width + 'px;height:' + bounds.height + 'px;pointer-events:none;z-index:3;';
      element.tabIndex = -1;
      element.setAttribute('aria-hidden', 'true');
      document.body.append(element);
      layoutGhosts.add(element);
      const animation = element.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.65)' }], timing);
      animation.onfinish = () => { element.remove(); layoutGhosts.delete(element); };
    }
    $('edges').animate([{ opacity: .25 }, { opacity: 1 }], timing);
  });
}
function joinMarkBoxes(boxes, obstacles) {
  const joins = [];
  const radius = 5;
  const gap = (a1, a2, b1, b2) => Math.max(0, a1 - b2, b1 - a2);
  function endpoints(a1, a2, b1, b2) {
    const low = Math.max(a1, b1), high = Math.min(a2, b2);
    if (low <= high) return [(low + high) / 2, (low + high) / 2];
    return a2 < b1 ? [a2 - radius, b1 + radius] : [a1 + radius, b2 - radius];
  }
  function corridor(x1, y1, x2, y2) {
    return { left: Math.min(x1, x2) - radius, right: Math.max(x1, x2) + radius,
      top: Math.min(y1, y2) - radius, bottom: Math.max(y1, y2) + radius };
  }
  function overlap(rectangles) {
    return rectangles.reduce((total, rect) => total + obstacles.reduce((area, box) => area +
      Math.max(0, Math.min(rect.right, box.right) - Math.max(rect.left, box.left)) *
      Math.max(0, Math.min(rect.bottom, box.bottom) - Math.max(rect.top, box.top)), 0), 0);
  }
  // Span the group using the closest available pair of boxes at each step.
  const distances = boxes.map(() => Infinity);
  const parents = boxes.map(() => -1);
  const connected = new Set();
  distances[0] = 0;
  for (const _box of boxes) {
    let next = -1;
    for (let i = 0; i < boxes.length; i++) {
      if (!connected.has(i) && (next < 0 || distances[i] < distances[next])) next = i;
    }
    const a = boxes[next], b = boxes[parents[next]];
    if (b) {
      const [x1, x2] = endpoints(a.left, a.right, b.left, b.right);
      const [y1, y2] = endpoints(a.top, a.bottom, b.top, b.bottom);
      const horizontal = [corridor(x1, y1, x2, y1), corridor(x2, y1, x2, y2)];
      const vertical = [corridor(x1, y1, x1, y2), corridor(x1, y2, x2, y2)];
      joins.push(...(overlap(horizontal) <= overlap(vertical) ? horizontal : vertical));
    }
    connected.add(next);
    for (let i = 0; i < boxes.length; i++) {
      if (connected.has(i)) continue;
      const other = boxes[i];
      const distance = gap(a.left, a.right, other.left, other.right) +
        gap(a.top, a.bottom, other.top, other.bottom);
      if (distance < distances[i]) {
        distances[i] = distance;
        parents[i] = next;
      }
    }
  }
  return joins;
}
function markOutline(boxes, obstacles, joins = []) {
  const left = Math.min(...boxes.map(box => box.left));
  const right = Math.max(...boxes.map(box => box.right));
  const top = Math.min(...boxes.map(box => box.top));
  const bottom = Math.max(...boxes.map(box => box.bottom));
  const blockers = obstacles.map(box => ({
    left: Math.max(left, box.left), right: Math.min(right, box.right),
    top: Math.max(top, box.top), bottom: Math.min(bottom, box.bottom)
  })).filter(box => box.left < box.right && box.top < box.bottom);
  const rectangles = [...boxes, ...blockers, ...joins];
  const xs = [...new Set(rectangles.flatMap(box => [box.left, box.right]))].sort((a, b) => a - b);
  const ys = [...new Set(rectangles.flatMap(box => [box.top, box.bottom]))].sort((a, b) => a - b);
  const stride = xs.length;
  const size = stride * ys.length;
  const selected = new Int16Array(size);
  const blocked = new Int16Array(size);
  // Accumulate coverage on the grid defined by rectangle edges.
  for (const [index, box] of rectangles.entries()) {
    if (index >= boxes.length + blockers.length) break;
    const grid = index < boxes.length ? selected : blocked;
    const x1 = xs.indexOf(box.left), x2 = xs.indexOf(box.right);
    const y1 = ys.indexOf(box.top) * stride, y2 = ys.indexOf(box.bottom) * stride;
    grid[y1 + x1]++;
    grid[y1 + x2]--;
    grid[y2 + x1]--;
    grid[y2 + x2]++;
  }
  for (const grid of [selected, blocked]) {
    for (let y = 0; y < ys.length; y++) {
      for (let x = 0; x < stride; x++) {
        const i = y * stride + x;
        if (x) grid[i] += grid[i - 1];
        if (y) grid[i] += grid[i - stride];
        if (x && y) grid[i] -= grid[i - stride - 1];
      }
    }
  }
  const filled = Uint8Array.from(selected, value => Number(value > 0));
  function bridge(start, length, step) {
    let previous = -1;
    for (let offset = 0; offset < length; offset++) {
      const i = start + offset * step;
      if (selected[i]) {
        if (previous >= 0) {
          for (let gap = previous + step; gap < i; gap += step) filled[gap] = 1;
        }
        previous = i;
      }
      if (blocked[i]) previous = -1;
    }
  }
  // Bridge only gaps between aligned selected rectangles with no intervening node.
  for (let y = 0; y < ys.length - 1; y++) bridge(y * stride, stride - 1, 1);
  for (let x = 0; x < stride - 1; x++) bridge(x, ys.length - 1, stride);
  for (const join of joins) {
    const x1 = xs.indexOf(join.left), x2 = xs.indexOf(join.right);
    const y1 = ys.indexOf(join.top), y2 = ys.indexOf(join.bottom);
    for (let y = y1; y < y2; y++) filled.fill(1, y * stride + x1, y * stride + x2);
  }

  // Flood the empty space from the grid perimeter so interior gaps have no outline.
  const outside = new Uint8Array(size);
  const queue = new Int32Array(size);
  let tail = 0;
  function visit(i) {
    if (!filled[i] && !outside[i]) {
      outside[i] = 1;
      queue[tail++] = i;
    }
  }
  const rows = ys.length - 1;
  const columns = stride - 1;
  for (let x = 0; x < columns; x++) {
    visit(x);
    visit((rows - 1) * stride + x);
  }
  for (let y = 0; y < rows; y++) {
    visit(y * stride);
    visit(y * stride + columns - 1);
  }
  for (let head = 0; head < tail; head++) {
    const i = queue[head];
    const x = i % stride, y = Math.floor(i / stride);
    if (x > 0) visit(i - 1);
    if (x + 1 < columns) visit(i + 1);
    if (y > 0) visit(i - stride);
    if (y + 1 < rows) visit(i + stride);
  }
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) filled[y * stride + x] = 1 - outside[y * stride + x];
  }

  const edges = new Map();
  function edge(from, to) {
    if (!edges.has(from)) edges.set(from, []);
    edges.get(from).push(to);
  }
  for (let y = 0; y < ys.length - 1; y++) {
    for (let x = 0; x < stride - 1; x++) {
      const i = y * stride + x;
      if (!filled[i]) continue;
      if (!filled[i - stride]) edge(i, i + 1);
      if (!filled[i + 1]) edge(i + 1, i + stride + 1);
      if (!filled[i + stride]) edge(i + stride + 1, i + stride);
      if (!x || !filled[i - 1]) edge(i + stride, i);
    }
  }

  const point = i => xs[i % stride] + ' ' + ys[Math.floor(i / stride)];
  const paths = [];
  while (edges.size) {
    const start = edges.keys().next().value;
    let i = start;
    let path = 'M ' + point(start);
    do {
      const next = edges.get(i);
      const to = next.pop();
      if (!next.length) edges.delete(i);
      i = to;
      if (i !== start) path += ' L ' + point(i);
    } while (i !== start);
    paths.push(path + ' Z');
  }
  if (paths.length > 1 && !joins.length) return markOutline(boxes, obstacles, joinMarkBoxes(boxes, obstacles));

  let labelLeft = left, labelRight = left;
  for (let x = 0; x < stride - 1;) {
    if (!filled[x]) { x++; continue; }
    const start = x;
    while (filled[x]) x++;
    if (xs[x] - xs[start] > labelRight - labelLeft) {
      labelLeft = xs[start];
      labelRight = xs[x];
    }
  }
  return { path: paths.join(' '), top, labelLeft, labelRight };
}
function renderMarks(diagram, edges) {
  if (!map.marks?.length) return;
  const bounds = new Map([...positions].map(([id, node]) => [id, {
    left: node.x - node.w / 2 - 10, right: node.x + node.w / 2 + 10,
    top: node.y - node.h / 2 - 10, bottom: node.y + node.h / 2 + 10
  }]));
  for (const mark of map.marks) {
    const ids = new Set(mark.ids);
    const boxes = mark.ids.map(id => bounds.get(id)).filter(Boolean);
    if (!boxes.length) continue;
    const obstacles = [...bounds].filter(([id]) => !ids.has(id)).map(([, box]) => box);
    const { path, top, labelLeft, labelRight } = markOutline(boxes, obstacles);
    const outline = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    outline.setAttribute('class', 'map-mark');
    outline.setAttribute('d', path);
    outline.style.setProperty('--mark-color', symbolColors[mark.color][1]);
    edges.append(outline);
    const label = document.createElement('span');
    label.className = 'map-mark-label';
    label.textContent = mark.label;
    Object.assign(label.style, {
      left: (labelLeft + labelRight) / 2 + 'px', top: top + 'px',
      maxWidth: labelRight - labelLeft - 24 + 'px'
    });
    diagram.append(label);
  }
}
function render() {
  updateNavigationButtons();
  if (!selectedNodes.has(selected)) selectedNodes = new Set([selected]);
  selectedNodes = new Set([...selectedNodes].filter(id => map.nodes.some(node => node.id === id)));
  const previousLayout = captureLayout();
  cancelFocusAnimation();
  $('undo-action').disabled = !undo.length;
  $('redo-action').disabled = !redo.length;
  positions = geometry();
  if (pending && !positions.has(pending)) pending = null;
  if (connectorSource) {
    connectorSource=connectorSource.filter(id=>positions.has(id));
    if(!connectorSource.length)connectorSource=null;
  }
  const diagram = $('diagram');
  const edges = $('edges');
  const ink = $('ink');
  diagram.replaceChildren(edges, ink);
  ink.replaceChildren();
  ink.setAttribute('width', width);
  ink.setAttribute('height', height);
  for (const stroke of map.doodles ?? []) ink.append(inkPath(stroke));
  edges.replaceChildren();
  edges.setAttribute('width', width);
  edges.setAttribute('height', height);
  renderMarks(diagram, edges);
  const printScale = Math.min(1.8, 1040 / width, 710 / height);
  diagram.style.setProperty('--print-scale', printScale);
  diagram.style.setProperty('--print-x', (1040 - width * printScale) / 2 + 'px');
  diagram.style.setProperty('--print-y', (710 - height * printScale) / 2 + 'px');
  for (const [id, entry] of positions) {
    const { x, y, w, h, item, color } = entry;
    const border = item.tag ? tags[item.tag][2] : palettes[Math.max(0, color)][1];
    if (item.parent !== null) {
      const parent = positions.get(item.parent);
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const d = entry.radialPadding ? `M ${parent.x} ${parent.y} L ${x} ${y}`
        : map.layout === 'down'
        ? `M ${parent.x} ${parent.y} C ${parent.x} ${(parent.y + y) / 2} ${x} ${(parent.y + y) / 2} ${x} ${y}`
        : `M ${parent.x} ${parent.y} C ${(parent.x + x) / 2} ${parent.y} ${(parent.x + x) / 2} ${y} ${x} ${y}`;
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', border);
      path.setAttribute('stroke-width', '2');
      if (parent.mathWinners?.includes(id)) path.setAttribute('class', 'math-extremum-link');
      edges.append(path);
    }
    const button = nodeElement(item, color, entry.mathValue);
    if (entry.radialPadding) {
      button.classList.add('radial-node');
      button.style.padding = entry.radialPadding;
    }
    Object.assign(button.style, {
      left: x - w / 2 + 'px', top: y - h / 2 + 'px',
      width: w + 'px', height: h + 'px'
    });
    diagram.append(button);
  }
  for (const [source, destination, caption] of map.connectors ?? []) {
    const a = positions.get(source);
    const b = positions.get(destination);
    if (!a || !b) continue;
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const length = Math.hypot(dx, dy) || 1;
    const bend = Math.min(90, Math.max(36, length / 3));
    const cx = Math.max(8, Math.min(width - 8, (a.x + b.x) / 2 - dy / length * bend));
    const cy = Math.max(8, Math.min(height - 8, (a.y + b.y) / 2 + dx / length * bend));
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', `M ${a.x} ${a.y} Q ${cx} ${cy} ${b.x} ${b.y}`);
    path.setAttribute('class', 'connector');
    path.dataset.source = source;
    path.dataset.destination = destination;
    edges.append(path);
    if (caption) {
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.textContent = caption;
      const textWidth = Math.min(270, width - 16);
      const midpoint = (a.x + 2 * cx + b.x) / 4;
      const labelX = Math.max(textWidth / 2 + 4, Math.min(width - textWidth / 2 - 4, midpoint));
      label.setAttribute('x', labelX);
      label.setAttribute('y', Math.max(14, (a.y + 2 * cy + b.y) / 4 - 7));
      label.setAttribute('class', 'connector-caption');
      edges.append(label);
      if (label.getComputedTextLength() > textWidth) {
        label.setAttribute('textLength', textWidth);
        label.setAttribute('lengthAdjust', 'spacingAndGlyphs');
      }
    }
  }
  $('document').textContent = map.nodes[0].label + (dirty() ? ' •' : '');
  updateNodeRelations();
  $('layout').value = map.layout;
  updateSearch();
  sizeDiagram();
  animateLayout(previousLayout);
}
function updateProperties() {
  const item = current();
  for (const button of $('tags').children) {
    button.setAttribute('aria-pressed', button.dataset.tag === (item.tag ?? 'default'));
  }
  $('font').value = item.font ?? 'default';
  const size = item.fontSize ?? 14;
  $('font-size').value = size + ' px';
  $('smaller').disabled = size <= minFont;
  $('larger').disabled = size >= maxFont;
}
function setProperty(key, value, includeDescendants = false) {
  const affected = key === 'tag' || (key === 'fontSize' && selectedNodes.size)
    ? new Set(selectedNodes) : new Set([selected]);
  if (includeDescendants) for (const id of selectedNodes) for (const descendant of descendants(id)) affected.add(descendant);
  const items = map.nodes.filter(({ id }) => affected.has(id));
  const fallback = key === 'fontSize' ? 14 : 'default';
  if (items.every((item) => (item[key] ?? fallback) === value)) return reveal();
  commit(() => {
    for (const item of items) {
      if (value === 'default' || (key === 'fontSize' && value === 14)) delete item[key];
      else item[key] = value;
    }
  });
  reveal();
}
for (const [key, [name, fill, border]] of Object.entries(tags)) {
  const button = document.createElement('button');
  button.dataset.tag = key;
  button.title = name + ' · ' + modifier + '-click to color this branch';
  button.dataset.colorName = name;
  button.setAttribute('aria-label', name);
  button.style.setProperty('--swatch', fill);
  button.style.setProperty('--swatch-border', border);
  button.onclick = (event) => setProperty('tag', key, mac ? event.metaKey : event.ctrlKey);
  $('tags').append(button);
}
for (const [key, [name]] of Object.entries(fonts)) $('font').add(new Option(name, key));
$('font').onchange = () => setProperty('font', $('font').value);
$('smaller').onclick = () => setProperty('fontSize', Math.max(minFont, (current().fontSize ?? 14) - 2));
$('larger').onclick = () => setProperty('fontSize', Math.min(maxFont, (current().fontSize ?? 14) + 2));
function highlight() {
  if (!groupMemberPick && positions.has(selected) && nodeHistory[nodeHistoryIndex] !== selected) {
    nodeHistory = [...nodeHistory.slice(0, nodeHistoryIndex + 1), selected].slice(-500);
    nodeHistoryIndex = nodeHistory.length - 1;
  }
  updateNodeRelations();
  for (const action of ['siblingBack', 'siblingForward', 'edit', 'child', 'sibling', 'numberChildren']) {
    const button = document.querySelector('[data-action="' + action + '"]');
    button.disabled = selectedNodes.size > 1;
  }
  const mixedDepths = selectionSpansDepths();
  for (const action of ['copy', 'cut', 'collapse']) {
    document.querySelector('[data-action="' + action + '"]').disabled = mixedDepths;
  }
  const connected = new Set();
  for (const [source, destination] of map.connectors ?? []) {
    if (selectedNodes.has(source)) connected.add(destination);
    if (selectedNodes.has(destination)) connected.add(source);
  }
  for (const path of $('edges').querySelectorAll('.connector')) {
    path.classList.toggle('active-connector', selectedNodes.has(path.dataset.source) || selectedNodes.has(path.dataset.destination));
  }
  updateProperties();
  $('connect').setAttribute('aria-pressed', connectorSource !== null);
  for (const button of $('diagram').querySelectorAll('.node')) {
    const id = button.dataset.node;
    button.classList.toggle('selected', selectedNodes.has(id));
    button.classList.toggle('connected', connected.has(id));
    button.classList.toggle('pending', Boolean((pending && cutClipboard?.roots.includes(id)) || id === pending || connectorSource?.includes(id)));
    button.classList.toggle('match', matches.includes(id));
    button.tabIndex = id === selected ? 0 : -1;
    button.setAttribute('aria-pressed', selectedNodes.has(id));
  }
}
function relationKey([a,b]) { return JSON.stringify([a,b].sort()); }
function visibleRelations() {
  return (map.connectors??[]).filter(([a,b])=>selectedNodes.has(a)||selectedNodes.has(b));
}
function updateNodeRelations() {
  const relations=visibleRelations();
  const owner=JSON.stringify([...selectedNodes].sort());
  if(relationSelectionOwner!==owner || relationSelectionVersion!==documentVersion) {
    relationSelection.clear();relationSelectionOwner=owner;relationSelectionVersion=documentVersion;
  }
  const relatedIds=new Set(relations.map(relationKey));
  relationSelection=new Set([...relationSelection].filter(id=>relatedIds.has(id)));
  updateRelationActions();
  const childCount=new Set(map.nodes.filter(node=>selectedNodes.has(node.parent)).map(node=>node.id)).size;
  $('count').textContent=map.nodes.length+' nodes · '+childCount+' '+(childCount===1?'child':'children')+' · '+relations.length+' '+(relations.length===1?'relation':'relations');
  $('relations-panel').hidden=!relationsVisible;
  $('workspace').classList.toggle('show-relations',relationsVisible);
  $('relations-toggle').setAttribute('aria-pressed',String(relationsVisible));
  if(!relationsVisible)return;
  const names=map.nodes.filter(node=>selectedNodes.has(node.id)).map(node=>node.label);
  $('relations-node').textContent=names.slice(0,2).join(', ')+(names.length>2?', …':'')+(names.length>1?' ('+names.length+' selected)':'');
  $('relations-node').title=names.join(', ');
  const list=$('relations-list');
  list.replaceChildren();
  for(const [a,b,caption] of relations) {
    const id=selectedNodes.has(a)?b:a;
    const key=relationKey([a,b]);
    const source=map.nodes.find(node=>node.id===(id===b?a:b));
    const related=map.nodes.find(node=>node.id===id);
    if(!related)continue;
    const row=document.createElement('div');row.className='relation-row';
    const checkbox=document.createElement('input');checkbox.type='checkbox';checkbox.checked=relationSelection.has(key);
    checkbox.setAttribute('aria-label','Select relation to '+related.label);
    checkbox.onchange=()=>{if(checkbox.checked)relationSelection.add(key);else relationSelection.delete(key);row.classList.toggle('relation-selected',checkbox.checked);updateRelationActions();};
    row.classList.toggle('relation-selected',checkbox.checked);
    const button=document.createElement('button');
    button.className='related-node';
    if(caption) { const detail=document.createElement('small');detail.className='relation-label';detail.textContent=caption;button.append(detail); }
    const name=document.createElement('span');name.textContent=related.label;button.append(name);
    if(names.length>1&&source){const origin=document.createElement('small');origin.textContent='From '+source.label;button.append(origin);}
    button.onclick=()=>{
      revealNodeAncestors(related);
      select(id);focusNode();
    };
    row.append(checkbox,button);list.append(row);
  }
  if(!list.children.length)list.textContent=names.length>1?'No relations for these nodes.':'No relations for this node.';
}
function updateRelationActions() {
  $('edit-relations').disabled=$('delete-relations').disabled=!relationSelection.size;
  $('relations-selection').textContent=relationSelection.size?relationSelection.size+' selected':'No relations selected';
}
function chosenRelations() {
  return visibleRelations().filter(pair=>relationSelection.has(relationKey(pair)));
}
$('connect-relations').onclick=()=>{
  if(busy||generating)return;
  act('connect');
};
$('deselect-relations').onclick=event=>{
  event.preventDefault();
  if(busy||generating)return;
  relationSelection.clear();updateNodeRelations();
};
function updateRelationLabelOptions(newLabel) {
  let saved=[];
  try { const value=JSON.parse(localStorage.getItem('branch3-relation-labels')??'[]');if(Array.isArray(value))saved=value; } catch {}
  const labels=new Set([...saved,...(map.connectors??[]).map(pair=>pair[2]),newLabel]
    .filter(label=>typeof label==='string'&&label.trim()&&label.length<=120).map(label=>label.trim()));
  const values=[...labels].slice(-1000);
  try {localStorage.setItem('branch3-relation-labels',JSON.stringify(values));} catch {}
  $('relation-label-options').replaceChildren(...values.sort((a,b)=>a.localeCompare(b)).map(value=>{
    const option=document.createElement('option');option.value=value;return option;
  }));
}
$('select-all-relations').onclick=event=>{
  event.preventDefault();
  if(busy||generating)return;
  relationSelection=new Set(visibleRelations().map(relationKey));
  updateNodeRelations();
};
$('delete-relations').onclick=()=>{
  if(busy||generating||!relationSelection.size)return;
  const chosen=new Set(chosenRelations());
  commit(()=>{map.connectors=(map.connectors??[]).filter(pair=>!chosen.has(pair));if(!map.connectors.length)delete map.connectors;});
  status('Selected relations deleted. '+shortcutLabel('undo')+' to undo.');
};
$('edit-relations').onclick=()=>{
  if(busy||generating||!relationSelection.size)return;
  const chosen=chosenRelations();if(!chosen.length)return;
  const dialog=$('connector-editor'),input=$('connector-caption');
  dialog.querySelector('h2').textContent='Edit relation label';
  updateRelationLabelOptions();
  const labels=new Set(chosen.map(pair=>pair[2]??''));input.value=labels.size===1?[...labels][0]:'';
  dialog.querySelector('form').onsubmit=event=>{
    event.preventDefault();const caption=input.value.trim();updateRelationLabelOptions(caption);dialog.close();
    commit(()=>{for(const pair of chosen){pair.splice(2);if(caption)pair.push(caption);}});
    status('Relation labels updated. '+shortcutLabel('undo')+' to undo.');
  };
  dialog.oncancel=()=>status('Relation editing canceled.');
  dialog.onclose=()=>{if(!dialog.open)reveal();};
  dialog.showModal();input.focus();input.select();
};
function toggleRelations() {
  relationsVisible=!relationsVisible;
  updateNodeRelations();
}
$('close-relations').onclick=toggleRelations;
function updateSearch(reset = false) {
  const query = $('search').value.trim().toLocaleLowerCase();
  const colorQuery = query.startsWith(':') ? query.slice(1).trim() : null;
  const colorKey = colorQuery === null ? undefined : Object.keys(tags).find((key) =>
    key === colorQuery || tags[key][0].toLocaleLowerCase() === colorQuery
  );
  matches = query ? map.nodes.filter(({ id }) => positions.has(id)).filter((item) => {
    if (colorQuery !== null) {
      if (colorKey === undefined) return false;
      if (colorKey === 'default') return !item.tag || item.tag === 'default';
      const automaticColors = ['green', 'amber', 'violet', 'rose'];
      const branchColor = positions.get(item.id)?.color;
      const displayedColor = item.tag && item.tag !== 'default'
        ? item.tag
        : branchColor >= 0 ? automaticColors[branchColor] : undefined;
      return displayedColor === colorKey;
    }
    return (item.label + (nodeType(item) === 'rich' ? ' ' + plainText(item.rich ?? '') : '')).toLocaleLowerCase().includes(query);
  }).map(({ id }) => id) : [];
  if (reset) matchIndex = -1;
  else matchIndex = matches.indexOf(selected);
  $('matches').textContent = !query ? '' : matchIndex < 0 ? String(matches.length) : `${matchIndex + 1}/${matches.length}`;
  $('prev').disabled = $('next').disabled = !matches.length;
  highlight();
}
function reveal(focus = true) {
  const button = $('diagram').querySelector('[data-node="' + CSS.escape(selected) + '"]');
  button.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  if (focus) button.focus({ preventScroll: true });
}
function nodeDepth(id) {
  let item = map.nodes.find(node => node.id === id);
  let depth = 0;
  while (item.parent !== null) {
    depth++;
    item = map.nodes.find(node => node.id === item.parent);
  }
  return depth;
}
function selectionSpansDepths() {
  return selectedNodes.size > 1 && [...selectedNodes].some(id => nodeDepth(id) !== nodeDepth(selected));
}
function selectionOrder(depth) {
  const ordered = [];
  function visit(item) {
    if (!positions.has(item.id)) return;
    if (depth === undefined || nodeDepth(item.id) === depth) ordered.push(item);
    for (const child of children(item.id)) visit(child);
  }
  visit(map.nodes[0]);
  return ordered;
}
function select(id, focus = true, extend = false) {
  const anchor = map.nodes.find(node => node.id === selectionAnchor);
  if (extend && anchor && positions.has(anchor.id)) {
    const depth = nodeDepth(id);
    const ordered = selectionOrder(nodeDepth(anchor.id) === depth ? depth : undefined);
    const from = ordered.findIndex(node => node.id === selectionAnchor);
    const to = ordered.findIndex(node => node.id === id);
    selectedNodes = new Set(ordered.slice(Math.min(from,to), Math.max(from,to)+1).map(node => node.id));
  } else {
    selectedNodes = new Set([id]);
    selectionAnchor = id;
  }
  selected = id;
  updateSearch();
  reveal(focus);
}
function toggleNodeSelection(id) {
  if (selectedNodes.has(id)) {
    if (selectedNodes.size === 1) return;
    selectedNodes.delete(id);
    if (selected === id) selected = [...selectedNodes].at(-1);
    if (selectionAnchor === id) selectionAnchor = selected;
  } else {
    selectedNodes.add(id);
    selected = id;
  }
  updateSearch();
  reveal();
}
function findNext(step) {
  if (!matches.length) return;
  const index = matchIndex < 0 ? (step > 0 ? 0 : matches.length - 1) : (matchIndex + step + matches.length) % matches.length;
  select(matches[index], false);
}
let focusFrame;
function cancelFocusAnimation() {
  if (focusFrame !== undefined) cancelAnimationFrame(focusFrame);
  focusFrame = undefined;
}
function focusNode() {
  cancelFocusAnimation();
  zoomTarget = undefined;
  const point = positions.get(selected);
  if (!point) return;
  const viewport = $('viewport');
  const startScale = scale;
  const startLeft = viewport.scrollLeft;
  const startTop = viewport.scrollTop;
  const start = performance.now();
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 350;
  const element = $('diagram').querySelector('[data-node="' + CSS.escape(selected) + '"]');
  element?.focus({ preventScroll: true });
  function step(now) {
    const progress = duration ? Math.min(1, (now - start) / duration) : 1;
    const eased = 1 - Math.pow(1 - progress, 3);
    scale = startScale + (1 - startScale) * eased;
    sizeDiagram();
    viewport.scrollTo(startLeft + (point.x - startLeft) * eased,
      startTop + (point.y - startTop) * eased);
    if (progress < 1) focusFrame = requestAnimationFrame(step);
    else {
      focusFrame = undefined;
      status('Focused at 100%.');
    }
  }
  focusFrame = requestAnimationFrame(step);
}
function fit() {
  cancelFocusAnimation();
  scale = Math.min(1.2, Math.max(0.01, Math.min(($('viewport').clientWidth - 38) / width, ($('viewport').clientHeight - 112) / height)));
  sizeDiagram();
  $('viewport').scrollTo(width * scale / 2, height * scale / 2);
}
const imageByteLimit = 50000;
let imageDraft;
let imageLoading = false;
let imageRequest = 0;
function showImageDraft() {
  $('image-preview').hidden = !imageDraft;
  if (imageDraft) $('image-preview').src = imageDraft.data;
  else $('image-preview').removeAttribute('src');
}
async function compressNodeImage(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    const ratio = Math.min(1, 200 / bitmap.width, 200 / bitmap.height);
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.floor(bitmap.width * ratio));
    canvas.height = Math.max(1, Math.floor(bitmap.height * ratio));
    canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    let blob;
    for (const quality of [0.9, 0.75, 0.55, 0.35, 0.15]) {
      blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/webp', quality));
      if (blob && blob.size <= imageByteLimit) break;
    }
    if (!blob || blob.size > imageByteLimit) throw Error('Could not compress this image.');
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(Error('Could not read this image.'));
      reader.readAsDataURL(blob);
    });
    return { data, width: canvas.width, height: canvas.height };
  } finally { bitmap?.close(); }
}
async function prepareImage(file) {
  const request = ++imageRequest;
  imageLoading = true;
  $('image-message').textContent = 'Preparing image…';
  let bitmap;
  try {
    const image = await compressNodeImage(file);
    if (request !== imageRequest) return;
    imageDraft = image;
    showImageDraft();
    $('image-message').textContent = image.width + ' × ' + image.height + ' pixels';
  } catch {
    if (request === imageRequest) $('image-message').textContent = 'Could not load this image. Choose a PNG, JPEG, WebP, GIF, or BMP file.';
  } finally {
    bitmap?.close();
    if (request === imageRequest) imageLoading = false;
  }
}
$('image-file').onchange = () => {
  const file = $('image-file').files[0];
  if (file) prepareImage(file);
};
$('image-drop').onkeydown = (event) => {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    $('image-file').click();
  }
};
for (const name of ['dragover', 'drop']) $('image-drop').addEventListener(name, (event) => {
  event.preventDefault();
  if (name === 'drop' && event.dataTransfer.files[0]) prepareImage(event.dataTransfer.files[0]);
});
$('editor').addEventListener('paste', (event) => {
  if (editorTab !== 'image' || event.target.matches('input:not([type="file"]), textarea, [contenteditable]')) return;
  const items = Array.from(event.clipboardData?.items ?? []);
  const image = items.find((item) => item.kind === 'file' && item.type.startsWith('image/'))?.getAsFile();
  if (!image) return;
  event.preventDefault();
  prepareImage(image);
});
function validImage(image) {
  if (!image || !Number.isInteger(image.width) || !Number.isInteger(image.height) ||
      image.width < 1 || image.width > 200 || image.height < 1 || image.height > 200 ||
      typeof image.data !== 'string') return false;
  const match = /^data:image\/(?:webp|png|jpeg);base64,([A-Za-z0-9+/]+={0,2})$/.exec(image.data);
  if (!match || match[1].length % 4) return false;
  return match[1].length / 4 * 3 - (match[1].endsWith('==') ? 2 : match[1].endsWith('=') ? 1 : 0) <= imageByteLimit;
}
let fileDraft;
let fileImporting = false;
let fileExtracting = false;
async function importDocument(source) {
  if (fileImporting) return;
  fileImporting = true;
  $('editor').querySelector('form').inert = true;
  $('file-message').textContent = 'Copying file…';
  try {
    const imported = await window.branch.importFile(source, file);
    if (imported) {
      fileDraft = imported;
      $('extract-document').checked = !$('extract-document').disabled && /\.(pdf|pptx?)$/i.test(imported.name);
      if (imported.rootLabel) $('label').value=imported.rootLabel.slice(0,120);
      else if (!$('label').value.trim()) $('label').value = imported.name.slice(0,120);
    }
    $('file-message').textContent = fileDraft?.name ?? 'Choose a file to import.';
  } catch (error) {
    $('file-message').textContent = 'Could not import the file. Choose a valid Branch, PDF, Word, Excel, or PowerPoint document.';
  } finally {
    fileImporting = false;
    $('editor').querySelector('form').inert = false;
  }
}
$('choose-import').onclick = () => importDocument();
function droppedDocument(event) {
  return Array.from(event.dataTransfer?.files ?? []).find(file => /\.(pdf|docx?|xlsx?|pptx?|branch)$/i.test(file.name));
}
$('file-drop').onkeydown = (event) => {
  if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); importDocument(); }
};
document.addEventListener('dragover', (event) => {
  if (!Array.from(event.dataTransfer?.types ?? []).includes('Files')) return;
  event.preventDefault();
});
document.addEventListener('drop', (event) => {
  if (!event.dataTransfer?.files.length) return;
  event.preventDefault();
  const file = droppedDocument(event);
  if (!file) return;
  if (document.querySelector('dialog[open]')) {
    if (!$('editor').open || editorTab !== 'file' || fileImporting || generating) return;
  } else {
    if (busy || doodling) return;
    edit('file');
    if (!$('editor').open) return;
  }
  selectEditorType('file');
  importDocument(window.branch.filePath(file));
});
const editorTabs = ['simple', 'rich', 'symbol', 'file', 'video', 'image', 'math', 'lookup', 'links', 'ai'];
function lookupReferences(documentMap) {
  return [...new Map([
    ...(documentMap.lookupReferences ?? []),
    ...documentMap.nodes.filter(item => item.lookup).map(({ lookup: { file, name } }) => ({ file, name }))
  ].map(reference => [reference.file, reference])).values()];
}
function branchAttachments(documentMap) {
  return [
    ...(documentMap.lookupReferences ?? []),
    ...documentMap.nodes.flatMap(item => [item.fileImport, item.lookup].filter(Boolean))
  ];
}
function findLookupNodes(nodes, key, budget) {
  const childrenByParent = new Map();
  for (const item of nodes) {
    if (!childrenByParent.has(item.parent)) childrenByParent.set(item.parent, []);
    childrenByParent.get(item.parent).push(item);
  }
  const copies = [];
  function append(item, parent) {
    if (copies.length >= budget) throw Error('Lookup results would exceed the ' + mapNodeLimit + '-node limit.');
    const id = crypto.randomUUID();
    copies.push({ ...item, id, parent, dx: 0, dy: 0 });
    for (const child of childrenByParent.get(item.id) ?? []) append(child, id);
  }
  for (const item of nodes) if (item.label.trim() === key) append(item, null);
  return copies;
}
const lookupReferencesDialog = $('lookup-references-dialog');
const lookupReferenceStatus = $('lookup-references-status');
let addingLookupReference = false;
function showLookupReferences() {
  const references = lookupReferences(map);
  $('lookup-references-list').replaceChildren(...references.map(({ name }) => {
    const row = document.createElement('li');
    row.textContent = name;
    return row;
  }));
  if (!references.length) lookupReferenceStatus.textContent = 'Add a .branch file to enable Lookup nodes.';
}
$('add-lookup-reference').onclick = async () => {
  if (addingLookupReference) return;
  addingLookupReference = true;
  const owner = map;
  const mapFile = file;
  $('add-lookup-reference').disabled = $('close-lookup-references').disabled = true;
  try {
    const reference = await window.branch.importFile(null, mapFile, true);
    if (!reference || map !== owner || file !== mapFile) return;
    const opened = await window.branch.readImportedMap(reference.file, mapFile, true);
    parse(opened.content);
    if (map !== owner || file !== mapFile) return;
    commit(() => (map.lookupReferences ??= []).push({ file: reference.file, name: reference.name }));
    showLookupReferences();
    lookupReferenceStatus.textContent = 'Reference added.';
  } catch (error) {
    lookupReferenceStatus.textContent = error.message.replace(/^Error invoking remote method '[^']+': Error: /, '');
  } finally {
    addingLookupReference = false;
    $('add-lookup-reference').disabled = $('close-lookup-references').disabled = false;
    $('add-lookup-reference').focus();
  }
};
lookupReferencesDialog.oncancel = event => { if (addingLookupReference) event.preventDefault(); };
let editorTab = 'simple';
let contentType = 'simple';
let videoPreparing = false;
let aiConfigured = false;
let generating = false;
function updateAIControls() {
  const topic = $('ai-topic');
  topic.placeholder = aiConfigured ? 'Enter a topic' : 'set the AI key from settings panel first.';
  topic.disabled = !aiConfigured;
  $('apply-node').disabled = editorTab === 'ai' && !aiConfigured;
}
window.branch.hasAIKey().then((available) => {
  aiConfigured = available;
  updateAIControls();
}).catch(() => updateAIControls());

async function generateChildren(parent, dialog) {
  const topic = $('ai-topic').value.trim();
  if (!topic || generating) return;
  if (topic.length > 120) {
    $('ai-note').textContent = 'Use a topic of 120 characters or fewer for the node name.';
    return;
  }
  generating = true;
  const form = dialog.querySelector('form');
  form.inert = true;
  $('ai-note').textContent = '';
  $('ai-progress').hidden = false;
  $('ai-progress').tabIndex = -1;
  $('ai-progress').focus();
  try {
    const removed = descendants(parent.id);
    removed.delete(parent.id);
    let context;
    if ($('ai-context').value === 'tree') {
      const { root, nodes, connectors } = querySnapshot();
      context = { root, nodes, connectors, target: parent.id };
    }
    const branches = await window.branch.generateTree(
      topic, mapNodeLimit - map.nodes.length + removed.size, context, 'generator', $('ai-depth').value
    );
    const generated = [];
    const unavailableImages=[];
    const downloadedImages=new Map();
    const usedImages=new Set();
    for (const branch of branches) {
      const item = node(crypto.randomUUID(), parent.id, branch.label);
      item.type = branch.type;
      if (branch.sources?.length) item.sources = branch.sources;
      else delete item.sources;
      if (branch.tag === 'default') delete item.tag;
      else if (branch.tag != null) item.tag = branch.tag;
      if (branch.type === 'rich' && branch.body !== null) {
        const body = document.createElement('div');
        body.textContent = branch.body;
        item.rich = body.innerHTML.replace(/\r?\n/g, '<br>');
      }
      if (branch.type === 'rich' && item.rich === undefined) item.rich = '';
      if (branch.type === 'symbol' && (branch.symbol !== null || !item.symbol)) {
        item.symbol = typeof branch.symbol === 'string' && Object.hasOwn(symbols, branch.symbol) ? branch.symbol : 'star';
      }
      const videoUrl = branch.mediaUrl && parseVideo(branch.mediaUrl);
      if (videoUrl) {
        item.type = 'video';
        item.video = await window.branch.videoPreview(videoUrl.url);
      } else if (branch.type === 'video' && branch.mediaUrl) {
        throw new Error('The AI returned an unsupported video link.');
      } else if (branch.type === 'image' && branch.mediaUrl) {
        $('ai-progress').textContent='Loading image: '+branch.label;
        try {
          const key=JSON.stringify([branch.mediaUrl,branch.sources??[],branch.label]);
          if(!downloadedImages.has(key))downloadedImages.set(key,window.branch.fetchImage(branch.mediaUrl,branch.sources??[],branch.label)
            .then(async remote=>({image:await compressNodeImage(new Blob([remote.bytes], { type: remote.type })),source:remote.source,url:remote.url})));
          const loaded=await downloadedImages.get(key);
          if(usedImages.has(loaded.image.data))throw Error('Duplicate image returned for another node.');
          usedImages.add(loaded.image.data);
          item.image=loaded.image;
          item.sources=[...new Set([loaded.source,loaded.url,...(item.sources??[])].filter(url=>typeof url==='string'&&url.length<=2000))].slice(0,10);
          item.type = 'image';
        }catch(error){
          unavailableImages.push(branch.label);
          item.type='rich';item.rich=error.message.includes('Duplicate image')?'A distinct image could not be verified. Open the source link to view it.':'Image unavailable. Open the source link to view it.';
        }
      }
      generated.push(item);
    }
    branches.forEach((branch, i) => {
      if (branch.parent !== null) generated[i].parent = generated[branch.parent].id;
    });
    commit(() => {
      parent.label = topic;
      parent.aiTopic = topic;
      parent.aiMode = 'generator';
      delete parent.collapsed;
      pending = null;
      connectorSource = null;
      removeNodes(removed);
      map.nodes.push(...generated);
    });
    dialog.close();
    reveal();
    status('Updated subtree with ' + generated.length + ' nodes. '+(unavailableImages.length?unavailableImages.length+' image(s) unavailable; source links preserved. ':'') + shortcutLabel('undo') + ' to undo.');
  } catch (error) {
    $('ai-note').textContent = error.message.replace(/^Error invoking remote method '[^']+': Error: /, '');
  } finally {
    generating = false;
    form.inert = false;
    $('ai-progress').hidden = true;
    if (dialog.open) $('ai-topic').focus();
  }
}
function selectEditorType(type) {
  editorTab = type;
  if (nodeTypes.includes(type)) contentType = type;
  for (const name of editorTabs) {
    const active = name === type;
    $(name + '-fields').hidden = !active;
    const tab = $(name + '-node-tab');
    tab.setAttribute('aria-selected', active);
    tab.tabIndex = active ? 0 : -1;
  }
  $('editor').classList.toggle('rich-editor', type === 'rich');
  $('editor').classList.toggle('file-editor', type === 'file');
  $('node-name-field').hidden = type === 'ai';
  $('label').disabled = type === 'ai';
  $('label').required = !['math', 'lookup'].includes(contentType);
  $('ai-topic').required = type === 'ai';
  $('video-url').disabled = type !== 'video';
  updateAIControls();
}
for (const type of editorTabs) {
  const tab = $(type + '-node-tab');
  tab.onclick = () => selectEditorType(type);
  tab.onkeydown = (event) => {
    const tabs = editorTabs.filter(name => {
      const button = $(name + '-node-tab');
      return !button.hidden && !button.disabled;
    });
    const index = tabs.indexOf(type);
    let next;
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
    if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault();
    selectEditorType(tabs[next]);
    $(tabs[next] + '-node-tab').focus();
  };
}
function edit(kind) {
  if (kind !== 'parent' && selectedNodes.size > 1) return status(kind === 'edit' ? 'Select one node to edit.' : 'Select one node to create a node.');
  const dialog = $('editor');
  const existing = current();
  const parentTargets = kind==='parent' ? [...selectedNodes] : [];
  if (kind !== 'edit' && map.nodes.length >= mapNodeLimit) return status('This map has reached the ' + mapNodeLimit + '-node limit.');
  const editing = kind === 'edit';
  fileDraft = editing ? existing.fileImport : undefined;
  $('file-message').textContent = fileDraft?.name ?? 'Choose a file to import.';
  const initialExtract = fileDraft?.extract ?? /\.(pdf|pptx?)$/i.test(fileDraft?.name ?? '');
  $('extract-document').checked = initialExtract;
  $('extract-document').disabled = kind==='parent';
  imageRequest++;
  imageLoading = false;
  $('video-url').value = editing ? existing.video?.url ?? '' : '';
  $('video-message').textContent = '';
  imageDraft = editing ? existing.image : undefined;
  $('image-file').value = '';
  $('image-message').textContent = '';
  showImageDraft();
  $('ai-node-tab').hidden = kind === 'sibling' || kind==='parent';
  $('ai-topic').value = existing.aiTopic ?? (editing ? existing.label : '');
  $('ai-replace-note').hidden = !children(existing.id).length;
  $('ai-context').value = 'topic';
  $('ai-note').textContent = '';
  dialog.oncancel = (event) => { if (generating || videoPreparing || fileImporting || fileExtracting) event.preventDefault(); };
  const initialType = editing
    ? nodeType(existing)
    : nodeTypes.includes(kind) ? kind : 'simple';
  const references = lookupReferences(map);
  const lookupFile = $('lookup-file');
  lookupFile.replaceChildren(...references.map(reference => new Option(reference.name, reference.file)));
  lookupFile.value = existing.lookup?.file ?? references[0]?.file ?? '';
  $('lookup-key').value = editing ? existing.lookup?.key ?? '' : '';
  $('lookup-note').textContent = '';
  $('lookup-node-tab').disabled = !references.length || kind === 'parent';
  $('lookup-node-tab').title = !references.length ? 'Add a .branch file in Lookup References (L) first.' : '';
  $('editor-title').textContent = editing ? 'Edit node' : kind==='parent' ? 'Add parent' : kind === 'sibling' ? 'Add sibling' : 'Add child';
  $('symbol-search').value = '';
  filterSymbols();
  const choice = (editing && existing.symbol) || 'star';
  $('symbol-options').querySelector('[value="' + choice + '"]').checked = true;
  $('symbol-color').value = (editing && existing.symbolColor) || 'default';
  $('symbol-color').onchange();
  selectEditorType(initialType);
  $('math-operator').value = editing ? existing.operator ?? '+' : '+';
  const previousSources = editing ? existing.sources ?? [] : [];
  const linksInput = $('node-links');
  linksInput.value = previousSources.join('\n');
  const initialLinks = linksInput.value;
  $('links-error').textContent = '';
  linksInput.oninput = () => { $('links-error').textContent = ''; };
  $('rich-body').innerHTML = kind === 'edit' ? existing.rich ?? '' : '';
  $('rich-error').textContent = '';
  $('label').value = kind === 'edit' ? existing.label : '';
  dialog.onclose = () => { if (!dialog.open) reveal(); };
  dialog.querySelector('form').onsubmit = async (event) => {
    event.preventDefault();
    if (generating || videoPreparing || fileImporting || fileExtracting) return;
    if (editorTab === 'ai') {
      if (aiConfigured) generateChildren(existing, dialog);
      return;
    }
    const editorType = contentType;
    const sources = linksInput.value === initialLinks
      ? previousSources
      : linksInput.value.split('\n').map(url => url.trim()).filter(Boolean);
    const sourcesChanged = sources.length !== previousSources.length ||
      sources.some((url, index) => url !== previousSources[index]);
    if (sourcesChanged && (sources.length > 10 || sources.some(url =>
      !previousSources.includes(url) &&
      (url.length > 2000 || !/^https?:\/\//.test(url) || !URL.canParse(url))))) {
      selectEditorType('links');
      $('links-error').textContent = sources.length > 10
        ? 'Enter up to 10 source URLs.'
        : 'Enter valid HTTP or HTTPS URLs of up to 2,000 characters.';
      linksInput.focus();
      return;
    }
    if (editorType === 'file' && !fileDraft) {
      selectEditorType('file');
      $('file-message').textContent = 'Choose a file first.';
      return;
    }
    if (imageLoading || (editorType === 'image' && !imageDraft)) {
      selectEditorType('image');
      $('image-message').textContent = imageLoading ? 'Wait for the image to finish preparing.' : 'Choose an image first.';
      return;
    }
    const operator = editorType === 'math' ? $('math-operator').value : undefined;
    const name = $('label').value.trim();
    const label = editing && operator && name === existing.operator ? operator
      : name || operator || (editorType === 'lookup' ? $('lookup-key').value.trim() : '');
    if (!label && editorType !== 'lookup') { $('label').focus(); return; }
    const body = sanitizeRich($('rich-body').innerHTML);
    if (body.length > richLimit) {
      selectEditorType('rich');
      $('rich-error').textContent = 'This note is too long. Shorten the text or split it into two nodes.';
      $('rich-body').focus();
      return;
    }
    const symbol = $('symbol-options').querySelector('input:checked').value;
    const symbolColor = $('symbol-color').value;
    const bodyChanged = body !== (editing ? existing.rich ?? '' : '');
    const symbolChanged = symbol !== choice || symbolColor !== ((editing && existing.symbolColor) || 'default');
    let video = editing ? existing.video : undefined;
    if (editorType === 'video') {
      const parsed = parseVideo($('video-url').value.trim());
      if (!parsed) {
        selectEditorType('video');
        $('video-message').textContent = 'Enter a valid YouTube or Vimeo video URL.';
        return;
      }
      if (video?.url !== parsed.url) {
        videoPreparing = true;
        dialog.querySelector('form').inert = true;
        $('video-message').textContent = 'Loading preview…';
        try { video = await window.branch.videoPreview(parsed.url); }
        catch { selectEditorType('video'); $('video-message').textContent = 'Could not load this video.'; return; }
        finally { videoPreparing = false; dialog.querySelector('form').inert = false; }
      }
    }
    let extraction;
    let branchImport;
    let lookup;
    let lookupMatches;
    if (editorType === 'lookup') {
      const reference = references.find(item => item.file === lookupFile.value);
      const key = $('lookup-key').value.trim();
      if (!reference || !key) {
        selectEditorType('lookup');
        $('lookup-note').textContent = 'Choose a reference file and enter a lookup key.';
        (reference ? $('lookup-key') : lookupFile).focus();
        return;
      }
      lookup = { ...reference, key };
      const replacing = editing ? descendants(existing.id).size - 1 : 0;
      const budget = mapNodeLimit - map.nodes.length - (editing ? 0 : 1) + replacing;
      const form = dialog.querySelector('form');
      fileExtracting = form.inert = true;
      $('lookup-note').textContent = 'Looking up matches…';
      try {
        const opened = await window.branch.readImportedMap(lookup.file, file, true);
        const referenceMap = parse(opened.content);
        lookupMatches = findLookupNodes(referenceMap.nodes, key, budget);
        const attachments = branchAttachments({ nodes: lookupMatches });
        if (attachments.length) await window.branch.transferImports(attachments, opened.file, file);
      } catch (error) {
        selectEditorType('lookup');
        $('lookup-note').textContent = error.message.replace(/^Error invoking remote method '[^']+': Error: /, '');
        return;
      } finally {
        fileExtracting = form.inert = false;
      }
    }
    if (editorType === 'file' && (editorTab !== 'links' || !editing || initialType !== 'file' ||
        fileDraft !== existing.fileImport || $('extract-document').checked !== initialExtract)) {
      const extract=kind!=='parent' && $('extract-document').checked;
      if (extract) {
        fileExtracting=true;
        dialog.querySelector('form').inert=true;
        $('ai-progress').hidden=false;
        $('ai-progress').textContent=fileDraft.file.endsWith('.branch')?'Importing Branch tree…':'Analyzing document…';
        const unsubscribe=window.branch.onExtractionProgress(message => {
          $('ai-progress').textContent=message;
        });
        try {
          const replacing=editing?descendants(existing.id).size-1:0;
          if(fileDraft.file.endsWith('.branch')) {
            const opened=await window.branch.readImportedMap(fileDraft.file,file);
            const importedMap=parse(opened.content);
            if(map.nodes.length+(editing?0:1)-replacing+importedMap.nodes.length-1>mapNodeLimit)throw Error('Importing would exceed the ' + mapNodeLimit + '-node limit.');
            if((map.doodles??[]).reduce((sum,stroke)=>sum+stroke.points.length,0)+
              (importedMap.doodles??[]).reduce((sum,stroke)=>sum+stroke.points.length,0)>inkPointLimit)throw Error('Importing would exceed the drawing limit.');
            await window.branch.transferImports(branchAttachments(importedMap),opened.file,file);
            branchImport=importedMap;
          } else {
            extraction=await window.branch.extractImport(fileDraft.file,Math.min(499, mapNodeLimit-map.nodes.length-(editing?0:1)+replacing), file);
          }
          if (extraction && !Array.isArray(extraction.nodes)) throw Error('Invalid extraction result.');
        } catch (error) {
          selectEditorType('file');
          $('file-message').textContent=error.message.replace(/^Error invoking remote method '[^']+': Error: /,'');
          return;
        } finally {
          unsubscribe();
          fileExtracting=false;
          dialog.querySelector('form').inert=false;
          $('ai-progress').hidden=true;
        }
      }
      fileDraft={...fileDraft,extract,...(extraction?{analysis:extraction.analysis}:{})};
    }
    const applyFields = (item) => {
      item.label = label;
      item.type = editorType;
      if (operator !== undefined) item.operator = operator;
      else delete item.operator;
      if (lookup) item.lookup = lookup;
      else delete item.lookup;
      if (imageDraft) item.image = imageDraft;
      if (video) item.video = video;
      if (fileDraft) item.fileImport = fileDraft;
      if (editorType === 'rich' || bodyChanged) item.rich = body;
      if (editorType === 'symbol' || symbolChanged) Object.assign(item, { symbol, symbolColor });
    };
    dialog.close();
    if (!editing || lookupMatches || label !== existing.label || editorType !== initialType || operator !== existing.operator || bodyChanged || symbolChanged || imageDraft !== existing.image || video !== existing.video || fileDraft !== existing.fileImport || sourcesChanged) {
      commit(() => {
        let importedRoot;
        if (editing) {
          applyFields(existing);
          importedRoot=existing;
        } else if(kind==='parent') {
          pending=null;connectorSource=null;
          const targets=map.nodes.filter(item=>parentTargets.includes(item.id));
          const ancestry=item=>{const result=[];let id=item.parent;while(id!==null){result.push(id);id=map.nodes.find(node=>node.id===id).parent;}result.push(null);return result;};
          const chains=targets.map(ancestry);
          const parent=chains[0].find(id=>chains.every(chain=>chain.includes(id)));
          const item=node(crypto.randomUUID(),parent,label);applyFields(item);
          let index=0;
          if(parent!==null){
            const branches=targets.map(target=>{let branch=target;while(branch.parent!==parent)branch=map.nodes.find(node=>node.id===branch.parent);return branch.id;});
            index=Math.min(...branches.map(id=>map.nodes.findIndex(node=>node.id===id)));
          }
          map.nodes.splice(index,0,item);
          for(const target of targets)target.parent=item.id;
          if(parent!==null)delete map.nodes.find(node=>node.id===parent).collapsed;
          for(const node of map.nodes)node.dx=node.dy=0;
          selected=item.id;selectedNodes=new Set([selected]);selectionAnchor=selected;
          importedRoot=item;
        } else {
          pending = null;
          connectorSource = null;
          selected = crypto.randomUUID();
          const item = node(selected, kind === 'sibling' ? existing.parent ?? existing.id : existing.id, label);
          const parent = map.nodes.find(({ id }) => id === item.parent);
          delete parent.collapsed;
          applyFields(item);
          if (kind === 'sibling' && existing.parent !== null) {
            const index = map.nodes.findIndex(node => node.id === existing.id);
            map.nodes.splice(index + 1, 0, item);
          } else {
            map.nodes.push(item);
          }
          importedRoot=item;
        }
        if (lookupMatches) {
          const removed = descendants(importedRoot.id);
          removed.delete(importedRoot.id);
          removeNodes(removed);
          delete importedRoot.collapsed;
          pending = null;
          connectorSource = null;
          map.nodes.push(...lookupMatches.map(item => item.parent === null ? { ...item, parent: importedRoot.id } : item));
        }
        if(branchImport) {
          const removed=descendants(importedRoot.id);
          removed.delete(importedRoot.id);
          removeNodes(removed);
          const sourceRoot=branchImport.nodes[0];
          const rootId=importedRoot.id,parentId=importedRoot.parent;
          const ids=new Map(branchImport.nodes.map(item=>[item.id,item.id===sourceRoot.id?rootId:crypto.randomUUID()]));
          const copiedRoot={...structuredClone(sourceRoot),id:rootId,parent:parentId,dx:0,dy:0};
          if(!copiedRoot.fileImport)copiedRoot.fileImport=fileDraft;
          for(const key of Object.keys(importedRoot))delete importedRoot[key];
          Object.assign(importedRoot,copiedRoot);
          map.nodes.push(...branchImport.nodes.slice(1).map(item=>({...structuredClone(item),id:ids.get(item.id),parent:ids.get(item.parent)})));
          if(branchImport.connectors?.length)(map.connectors??=[]).push(...branchImport.connectors.map(([a,b,...caption])=>[ids.get(a),ids.get(b),...caption]));
          // Imported maps carry manual offsets from their original canvas.
          // Reflow the combined hierarchy as one map before positioning imported ink.
          for(const item of map.nodes)item.dx=item.dy=0;
          if(branchImport.doodles?.length) {
            const layout=geometry(),root=layout.get(map.nodes[0].id),imported=layout.get(rootId);
            (map.doodles??=[]).push(...branchImport.doodles.map(stroke=>({...stroke,
              points:stroke.points.map(([x,y])=>[x+imported.x-root.x,y+imported.y-root.y])})));
          }
        }
        if (sourcesChanged) {
          if (sources.length) importedRoot.sources = sources;
          else delete importedRoot.sources;
        }
        if (extraction) {
          const removed=descendants(importedRoot.id);
          removed.delete(importedRoot.id);
          removeNodes(removed);
          delete importedRoot.collapsed;
          const ids=extraction.nodes.map(()=>crypto.randomUUID());
          map.nodes.push(...extraction.nodes.map((branch,i) => {
            const item=node(ids[i],branch.parent===null?importedRoot.id:ids[branch.parent],branch.label);
            if (branch.body) {
              const text=document.createElement('div');
              text.textContent=branch.body;
              item.type='rich';
              item.rich=text.innerHTML.replace(/\n/g,'<br>');
            }
            return item;
          }));
        }
      });
      if(branchImport)fit();
      if (lookupMatches) {
        const count = lookupMatches.filter(item => item.parent === null).length;
        status(count ? count + (count === 1 ? ' matching node added.' : ' matching nodes added.') : 'No matching nodes found.');
      }
    }
    reveal();
  };
  dialog.showModal();
  $('label').focus();
  $('label').select();
}
$('cancel-edit').onclick = () => $('editor').close();
async function copyTree(cut) {
  if (selectionSpansDepths()) return status('Select nodes at the same level to cut or copy branches.');
  const roots = map.nodes.filter(item => {
    if (!selectedNodes.has(item.id)) return false;
    let ancestor = item.parent;
    while (ancestor !== null) {
      if (selectedNodes.has(ancestor)) return false;
      ancestor = map.nodes.find(node => node.id === ancestor).parent;
    }
    return true;
  }).map(item => item.id);
  if (cut && roots.includes(map.nodes[0].id)) return status('Choose nodes below the root to cut.');
  const ids = new Set();
  for (const root of roots) for (const id of descendants(root)) ids.add(id);
  const nodes = map.nodes.filter(item => ids.has(item.id)).map(item => ({
    ...structuredClone(item), parent: roots.includes(item.id) ? null : item.parent
  }));
  const token = crypto.randomUUID();
  const payload = { branch3Clipboard: 1, nodes, roots, originMap: file,
    connectors: (map.connectors ?? []).filter(([a,b]) => ids.has(a) && ids.has(b)),
    cutToken: cut ? token : null };
  try {
    await window.branch.copySubtree(JSON.stringify(payload));
    cutClipboard = cut ? { token, roots, version: documentVersion } : null;
    pending = cut ? roots[0] : null;
    highlight();
    status(cut ? 'Select a destination and paste to move this subtree. Esc cancels.' : 'Subtree copied. Select a destination and paste.');
  } catch { status('Could not copy the subtree.'); }
}
function pasteTree(payload) {
  let copied;
  let roots;
  if (Array.isArray(payload.roots)) {
    roots = payload.roots;
    if (!roots.length || new Set(roots).size !== roots.length || !Array.isArray(payload.nodes) ||
        !roots.every(id => payload.nodes.some(node => node.id === id && node.parent === null))) throw Error('Invalid clipboard roots.');
    const virtual = crypto.randomUUID();
    copied = parse(JSON.stringify({version:1,layout:map.layout,
      nodes:[node(virtual,null,'Clipboard'), ...payload.nodes.map(item => ({
        ...item, parent: item.parent === null ? virtual : item.parent
      }))],connectors:payload.connectors}), mapNodeLimit + 1);
    copied.nodes = copied.nodes.slice(1).map(item => ({...item,parent:item.parent===virtual?null:item.parent}));
    if (copied.nodes.filter(item=>item.parent===null).length!==roots.length) throw Error('Invalid roots.');
  } else {
    copied = parse(JSON.stringify({version:1,layout:map.layout,nodes:payload.nodes,connectors:payload.connectors}));
    roots = [copied.nodes[0].id];
  }
  const destination = selected;
  const moving = cutClipboard && payload.cutToken === cutClipboard.token &&
    cutClipboard.version === documentVersion && pending === cutClipboard.roots[0];
  if (moving) {
    if (cutClipboard.roots.some(id => !map.nodes.some(node=>node.id===id))) return status('The cut nodes are no longer available. Copy them again.');
    if (cutClipboard.roots.some(id => descendants(id).has(destination))) return status('Choose a destination outside the cut subtree.');
    commit(() => {
      const movingRoots = cutClipboard.roots;
      const items = movingRoots.map(id=>map.nodes.find(node=>node.id===id));
      for (const item of items) {
        item.parent = destination;
        item.dx = item.dy = 0;
      }
      map.nodes = [...map.nodes.filter(node=>!movingRoots.includes(node.id)), ...items];
      delete current().collapsed;
      selected = movingRoots[0];
      selectedNodes = new Set(movingRoots);
      selectionAnchor = selected;
      pending = null;
      cutClipboard = null;
    });
    status('Subtree moved.');
  } else {
    if (map.nodes.length + copied.nodes.length > mapNodeLimit) return status('Pasting would exceed the ' + mapNodeLimit + '-node limit.');
    const ids = new Map(copied.nodes.map(item => [item.id, crypto.randomUUID()]));
    const nodes = copied.nodes.map(item => ({...item, id: ids.get(item.id),
      parent: item.parent === null ? destination : ids.get(item.parent)}));
    for (const item of nodes) if (roots.some(id => ids.get(id) === item.id)) item.dx = item.dy = 0;
    commit(() => {
      delete current().collapsed;
      map.nodes.push(...nodes);
      if (copied.connectors?.length) (map.connectors ??= []).push(...copied.connectors.map(([a,b,...caption]) =>
        [ids.get(a),ids.get(b),...caption]));
      selected = ids.get(roots[0]);
      selectedNodes = new Set(roots.map(id=>ids.get(id)));
      selectionAnchor = selected;
      pending = null;
      cutClipboard = null;
    });
    status('Subtree pasted.');
  }
  reveal();
}
document.addEventListener('paste', async (event) => {
  if (document.querySelector('dialog[open]') || busy || generating || doodling || groupMemberPick ||
      event.target.closest('input, textarea, [contenteditable]')) return;
  const clipboard = event.clipboardData;
  if (!clipboard) return;
  const picture = Array.from(clipboard.items).find((item) =>
    item.kind === 'file' && item.type.startsWith('image/')
  )?.getAsFile();
  const text = clipboard.getData('text/plain').trim();
  if (text.startsWith('{')) {
    try {
      const payload = JSON.parse(text);
      if (payload.branch3Clipboard === 1) {
        event.preventDefault();
        try {
          const pasteVersion=documentVersion;
          const pasteDestination=selected;
          const references=branchAttachments({ nodes: payload.nodes ?? [] });
          if(references.length) await window.branch.transferImports(references,payload.originMap ?? null,file);
          if(pasteVersion!==documentVersion||pasteDestination!==selected) {
            status('The destination changed while copying attachments. Paste again to continue.');
            return;
          }
          pasteTree(payload);
        } catch { status('The clipboard does not contain a valid Branch3 subtree.'); }
        return;
      }
    } catch {}
  }
  const video = text ? parseVideo(text) : null;
  if (!picture && !text) return;
  event.preventDefault();
  const kind = picture ? 'image' : video ? 'video' : text.length > 120 || text.includes('\n') ? 'rich' : 'child';
  edit(kind);
  if (!$('editor').open) return;
  if (picture) {
    $('label').value = picture.name && !/^image\./i.test(picture.name)
      ? picture.name.replace(/\.[^.]+$/, '').slice(0, 120) : 'Pasted image';
    prepareImage(picture);
  } else if (video) {
    $('label').value = video.provider === 'youtube' ? 'YouTube video' : 'Vimeo video';
    $('video-url').value = video.url;
  } else {
    $('label').value = text.split(/\r?\n/)[0].slice(0, 120);
    if (kind === 'rich') {
      const content = document.createElement('div');
      content.textContent = text;
      $('rich-body').innerHTML = content.innerHTML.replace(/\r?\n/g, '<br>');
      if ($('rich-body').innerHTML.length > richLimit) {
        $('rich-error').textContent = 'This text exceeds the note limit. Shorten it before applying.';
      }
    }
  }
});
const richBody = $('rich-body');
richBody.addEventListener('paste', (event) => {
  event.preventDefault();
  document.execCommand('insertText', false, event.clipboardData.getData('text/plain'));
});
richBody.addEventListener('drop', (event) => event.preventDefault());
const formatting = $('formatting');
formatting.addEventListener('mousedown', (event) => {
  if (event.target.closest('[data-format]')) event.preventDefault();
});
formatting.addEventListener('click', (event) => {
  const button = event.target.closest('[data-format]');
  if (!button) return;
  richBody.focus();
  document.execCommand(button.dataset.format);
});
function sameConnector(pair, a, b) {
  return (pair[0] === a && pair[1] === b) || (pair[0] === b && pair[1] === a);
}
function finishConnector() {
  const sources = (connectorSource ?? []).filter(id => map.nodes.some(item=>item.id===id));
  const destinations = [...selectedNodes].filter(id => map.nodes.some(item=>item.id===id));
  if (!sources.length || !destinations.length) return status('Select destination nodes. Esc cancels.');
  if (destinations.some(id=>sources.includes(id))) {
    return status('Source and destination selections must not overlap. Choose different destination nodes. Esc cancels.');
  }
  const pairs=sources.flatMap(source=>destinations.map(destination=>[source,destination]));
  const additions=pairs.filter(([source,destination])=>!(map.connectors??[]).some(pair=>sameConnector(pair,source,destination)));
  const apply = (caption = '') => {
    commit(() => {
      for(const [source,destination] of pairs) {
        const existing=(map.connectors??[]).findIndex(pair=>sameConnector(pair,source,destination));
        if(existing>=0)map.connectors.splice(existing,1);
        else {
          const pair=[source,destination];
          if(caption)pair.push(caption);
          (map.connectors??=[]).push(pair);
        }
      }
      if(!map.connectors?.length)delete map.connectors;
      connectorSource=null;
    });
    status('Connections updated. ' + shortcutLabel('undo') + ' to undo.');
    reveal();
  };
  if(!additions.length) { apply(); return; }
  const dialog = $('connector-editor');
  dialog.querySelector('h2').textContent='Connector caption';
  updateRelationLabelOptions();
  const input = $('connector-caption');
  input.value = '';
  connectorSource = null;
  highlight();
  dialog.querySelector('form').onsubmit = (event) => {
    event.preventDefault();
    const caption = input.value.trim();
    updateRelationLabelOptions(caption);
    dialog.close();
    apply(caption);
  };
  dialog.oncancel = () => status('Connector canceled.');
  dialog.onclose = () => { if (!dialog.open) reveal(); };
  dialog.showModal();
  input.focus();
}
$('cancel-connector').onclick = () => {
  $('connector-editor').close();
  status('Connector canceled.');
};
function removeMarkedNodes(documentMap, removed) {
  if (!documentMap.marks) return;
  documentMap.marks = documentMap.marks.map(mark => ({
    ...mark, ids: mark.ids.filter(id => !removed.has(id))
  })).filter(mark => mark.ids.length);
  if (!documentMap.marks.length) delete documentMap.marks;
}
function removeNodes(removed) {
  if (!removed.size) return;
  map.nodes = map.nodes.filter(({ id }) => !removed.has(id));
  removeMarkedNodes(map, removed);
  if (map.connectors) {
    map.connectors = map.connectors.filter(([a, b]) => !removed.has(a) && !removed.has(b));
    if (!map.connectors.length) delete map.connectors;
  }
}
function collapseToLevel(level) {
  const depths = new Map([[map.nodes[0].id, 1]]);
  const queue = [map.nodes[0]];
  for (const item of queue) {
    const depth = depths.get(item.id);
    for (const child of children(item.id)) {
      depths.set(child.id, depth + 1);
      queue.push(child);
    }
  }
  commit(() => {
    for (const item of map.nodes) {
      if (depths.get(item.id) >= level && children(item.id).length) item.collapsed = true;
      else delete item.collapsed;
    }
    while (depths.get(selected) > level) selected = current().parent;
  });
  reveal();
  status('Showing ' + level + (level === 1 ? ' level.' : ' levels.'));
}
function openChildNumbering() {
  if (selectedNodes.size !== 1) return status('Select one parent node to set child numbering.');
  const item = current();
  const dialog = $('numbering-dialog');
  const field = $('child-numbering');
  field.value = item.childNumbering ?? '';
  const notice = $('numbering-notice');
  const hasChildren = children(item.id).length > 0;
  field.onchange = () => { notice.hidden = hasChildren || !field.value; };
  field.onchange();
  dialog.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const system = field.value;
    if ((item.childNumbering ?? '') !== system) {
      commit(() => {
        if (system) item.childNumbering = system;
        else delete item.childNumbering;
      });
    }
    dialog.close();
    reveal();
    if (system && !hasChildren) status(notice.textContent);
  };
  dialog.showModal();
}
$('cancel-numbering').onclick = () => $('numbering-dialog').close();
const markDialog = $('mark-dialog');
const markLabel = $('mark-label');
const markColor = $('mark-color');
function setMarkColor(palette, color) {
  palette.dataset.color = color;
  for (const swatch of palette.children) {
    swatch.setAttribute('aria-pressed', String(swatch.dataset.color === color));
  }
}
function populateMarkColors(palette) {
  for (const [color, [name, fill, border]] of Object.entries(tags)) {
    if (color === 'default') continue;
    const swatch = document.createElement('button');
    swatch.type = 'button';
    swatch.dataset.color = color;
    swatch.title = name;
    swatch.setAttribute('aria-label', name);
    swatch.style.setProperty('--swatch', fill);
    swatch.style.setProperty('--swatch-border', border);
    swatch.onclick = () => setMarkColor(palette, color);
    palette.append(swatch);
  }
}
populateMarkColors(markColor);
function deleteMark(mark) {
  commit(() => {
    map.marks = map.marks.filter(item => item !== mark);
    if (!map.marks.length) delete map.marks;
  });
}
$('cancel-mark').onclick = () => markDialog.close();
function openMarkDialog() {
  if (!selectedNodes.size) return status('Select at least one node to mark.');
  const ids = [...selectedNodes];
  const existing = map.marks?.find(mark => mark.ids.length === ids.length && mark.ids.every(id => selectedNodes.has(id)));
  if (!existing && (map.marks?.length ?? 0) >= 500) return status('This map already has 500 marks.');
  markLabel.value = existing?.label ?? '';
  setMarkColor(markColor, existing?.color ?? 'gray');
  const remove = $('remove-mark');
  remove.hidden = !existing;
  remove.onclick = () => {
    deleteMark(existing);
    markDialog.close();
    reveal();
  };
  markDialog.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const label = markLabel.value.trim();
    if (!label) return markLabel.focus();
    const color = markColor.dataset.color;
    if (!existing || existing.label !== label || existing.color !== color) {
      commit(() => {
        if (existing) Object.assign(existing, { label, color });
        else (map.marks ??= []).push({ ids, label, color });
      });
    }
    markDialog.close();
    reveal();
  };
  markDialog.showModal();
  markLabel.select();
}
const groupsDialog = $('groups-dialog');
let groupMemberPick;
function finishGroupMemberPick(confirm) {
  const pick = groupMemberPick;
  const additions = confirm ? [...selectedNodes].filter(id => !pick.mark.ids.includes(id) && positions.has(id)) : [];
  groupMemberPick = undefined;
  for (const control of pick.controls) control.inert = false;
  const sameMap = map === pick.map && map.marks?.includes(pick.mark);
  if (map === pick.map) {
    ({ selected, selectedNodes, selectionAnchor } = pick.selection);
    updateSearch();
    reveal();
  }
  if (!sameMap) return;
  if (additions.length) {
    commit(() => pick.mark.ids.push(...additions));
    pick.renderMembers();
  }
  $('groups-status').textContent = confirm
    ? additions.length ? additions.length + (additions.length === 1 ? ' member added.' : ' members added.') : 'No new members selected.'
    : 'Adding members canceled.';
  status($('groups-status').textContent);
  groupsDialog.showModal();
  pick.button.focus();
}
function renderGroups() {
  const marks = map.marks ?? [];
  const nodeNames = new Map(map.nodes.map(({ id, label }) => [id, label]));
  $('groups-empty').hidden = Boolean(marks.length);
  $('groups-list').replaceChildren(...marks.map((mark, index) => {
    const form = document.createElement('form');
    form.className = 'group-editor';
    form.method = 'dialog';
    const heading = document.createElement('h3');
    heading.textContent = mark.label;
    const members = document.createElement('section');
    members.className = 'group-members';
    members.setAttribute('aria-label', 'Group members');
    const add = document.createElement('button');
    add.type = 'button';
    add.textContent = 'Add member';
    function renderMembers() {
      const chips = mark.ids.map(id => {
        const name = nodeNames.get(id);
        const chip = document.createElement('span');
        chip.className = 'group-member-chip';
        const removeMember = document.createElement('button');
        removeMember.type = 'button';
        removeMember.textContent = '×';
        removeMember.setAttribute('aria-label', 'Remove ' + name + ' from group');
        removeMember.disabled = mark.ids.length === 1;
        if (removeMember.disabled) chip.title = 'Use Delete group to remove the last member.';
        removeMember.onclick = () => {
          commit(() => { mark.ids = mark.ids.filter(memberId => memberId !== id); });
          renderMembers();
          add.focus();
          $('groups-status').textContent = name + ' removed from group.';
        };
        chip.append(name, removeMember);
        return chip;
      });
      members.replaceChildren(...chips, add);
    }
    add.onclick = () => {
      if (doodling) toggleDoodle(false);
      const controls = [...document.querySelectorAll('header, #map-tools, .map-navigation')].filter(control => !control.inert);
      for (const control of controls) control.inert = true;
      groupMemberPick = { mark, map, renderMembers, button: add,
        controls, selection: { selected, selectedNodes, selectionAnchor } };
      groupsDialog.close();
      selectedNodes = new Set();
      updateSearch();
      reveal();
      status('Select nodes for ' + mark.label + '. ' + modifier + '-click to add to the selection. Enter confirms. Esc cancels.');
    };
    renderMembers();
    const label = document.createElement('input');
    label.id = 'group-label-' + index;
    label.maxLength = 120;
    label.required = true;
    label.value = mark.label;
    const labelCaption = document.createElement('label');
    labelCaption.htmlFor = label.id;
    labelCaption.textContent = 'Label';
    const color = document.createElement('div');
    color.className = 'mark-palette';
    color.setAttribute('role', 'group');
    color.setAttribute('aria-label', 'Colour');
    populateMarkColors(color);
    setMarkColor(color, mark.color);
    const colorCaption = document.createElement('span');
    colorCaption.textContent = 'Colour';
    const actions = document.createElement('div');
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Delete group';
    remove.onclick = () => {
      deleteMark(mark);
      form.remove();
      $('groups-empty').hidden = Boolean(map.marks?.length);
      groupsDialog.querySelector('button').focus();
      $('groups-status').textContent = 'Group deleted. ' + shortcutLabel('undo') + ' to undo.';
    };
    const save = document.createElement('button');
    save.textContent = 'Save changes';
    save.className = 'dark';
    actions.append(remove, save);
    form.onsubmit = event => {
      event.preventDefault();
      const text = label.value.trim();
      if (!text) return label.focus();
      if (mark.label !== text || mark.color !== color.dataset.color) {
        commit(() => Object.assign(mark, { label: text, color: color.dataset.color }));
      }
      heading.textContent = label.value = text;
      $('groups-status').textContent = 'Group updated.';
    };
    form.append(heading, members, labelCaption, label, colorCaption, color, actions);
    return form;
  }));
}
function openGroups() {
  $('groups-status').textContent = '';
  renderGroups();
  groupsDialog.showModal();
}
function act(action) {
  if (action === 'lookupReferences') {
    lookupReferenceStatus.textContent = '';
    showLookupReferences();
    return lookupReferencesDialog.showModal();
  }
  if (action === 'groups') return openGroups();
  if (action === 'mark') return openMarkDialog();
  if (action === 'numberChildren') return openChildNumbering();
  if(action==='relations')return toggleRelations();
  if(action==='aiQuery') return openAIQuery();
  if (action === 'copy' || action === 'cut') return copyTree(action === 'cut');
  if (action === 'siblingBack' || action === 'siblingForward') {
    if (selectedNodes.size > 1) return status('Select one node to change sibling order.');
    const item = current();
    if (item.parent === null) return status('The root has no siblings.');
    const siblings = children(item.parent);
    const index = siblings.findIndex(({ id }) => id === selected);
    const next = index + (action === 'siblingForward' ? 1 : -1);
    if (next < 0 || next >= siblings.length) return status('Node is already at the end of its sibling order.');
    commit(() => {
      const from = map.nodes.findIndex(({ id }) => id === item.id);
      const to = map.nodes.findIndex(({ id }) => id === siblings[next].id);
      [map.nodes[from], map.nodes[to]] = [map.nodes[to], map.nodes[from]];
    });
    reveal();
    status('Sibling order updated.');
    return;
  }
  if (action === 'focus') return focusNode();
  if (['level1', 'level2', 'level3'].includes(action)) return collapseToLevel(Number(action.at(-1)));
  if (action === 'doodle') return toggleDoodle(!doodling);
  if (action === 'collapse') {
    if (selectionSpansDepths()) return status('Select nodes at the same level to collapse or expand branches.');
    const branches = map.nodes.filter(item => selectedNodes.has(item.id) && (item.collapsed || children(item.id).length));
    if (!branches.length) return status('The selection has no children.');
    const collapse = branches.some(item => !item.collapsed);
    commit(() => {
      for (const item of branches) {
        if (collapse) item.collapsed = true;
        else delete item.collapsed;
      }
    });
    reveal();
    status(collapse ? 'Children collapsed.' : 'Children expanded.');
    return;
  }
  if (action === 'connect') {
    pending = null;
    connectorSource = [...selectedNodes];
    highlight();
    reveal();
    status('Connecting ' + connectorSource.length + ' source node(s). Select destination node(s), then press ' + shortcutLabel('confirmConnector') + '. Esc cancels.');
    return;
  }
  if (['child', 'parent', 'sibling', 'edit', 'rich', 'symbol'].includes(action)) return edit(action);
  if (action === 'splice') {
    const item = current();
    if (item.parent === null) return status('Select a node below the root to splice.');
    const promoted = children(item.id);
    commit(() => {
      const promotedIds = new Set(promoted.map(({ id }) => id));
      for (const child of promoted) child.parent = item.parent;
      // Insert children at the removed node's place among its siblings.
      map.nodes = map.nodes.flatMap((node) =>
        node.id === item.id ? promoted.concat(node) : promotedIds.has(node.id) ? [] : [node]
      );
      selected = item.parent;
      removeNodes(new Set([item.id]));
      pending = null;
      connectorSource = null;
    });
    status('Node spliced. ' + shortcutLabel('undo') + ' to undo.');
    reveal();
    return;
  }
  if (action === 'delete') {
    if (selectedNodes.has(map.nodes[0].id)) return status('The central node stays in the map. Remove it from the selection to delete these nodes.');
    const removed = new Set();
    for (const id of selectedNodes) for (const descendant of descendants(id)) removed.add(descendant);
    let parent = current().parent;
    while (removed.has(parent)) parent = map.nodes.find(node => node.id === parent).parent;
    commit(() => {
      selected = parent;
      selectedNodes = new Set([parent]);
      selectionAnchor = parent;
      removeNodes(removed);
      pending = null;
      connectorSource = null;
    });
    status('Branch deleted. ' + shortcutLabel('undo') + ' to undo.');
    reveal();
  }

}
function revealNodeAncestors(item) {
  const ancestors = [];
  for (let parent = item.parent; parent !== null;) {
    const ancestor = map.nodes.find(node => node.id === parent);
    if (ancestor.collapsed) ancestors.push(ancestor);
    parent = ancestor.parent;
  }
  if (ancestors.length) commit(() => {
    for (const ancestor of ancestors) delete ancestor.collapsed;
  });
}
function navigateHierarchy(action) {
  const item = current();
  if (action === 'goParent') {
    if (item.parent !== null) select(item.parent);
  } else if (action === 'goFirstChild') {
    const child = children(item.id)[0];
    if (child) {
      revealNodeAncestors(child);
      select(child.id);
    }
  } else if (item.parent !== null) {
    const siblings = children(item.parent);
    const step = action === 'goNextSibling' ? 1 : -1;
    const sibling = siblings[siblings.findIndex(node => node.id === item.id) + step];
    if (sibling) select(sibling.id);
  }
}
function navigateNodeHistory(step) {
  for (let index = nodeHistoryIndex + step; index >= 0 && index < nodeHistory.length; index += step) {
    const id = nodeHistory[index];
    const item = map.nodes.find(node => node.id === id);
    if (!item || id === selected) continue;
    revealNodeAncestors(item);
    nodeHistoryIndex = index;
    select(id);
    return;
  }
}
function navigate(key, move) {
  const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const [dx, dy] = directions[key];
  if (move) {
    commit(() => {
      for (const item of map.nodes.filter(node => selectedNodes.has(node.id))) {
        // Ancestor offsets already move selected descendants.
        let parent = item.parent;
        let inherited = false;
        while (parent !== null) {
          if (selectedNodes.has(parent)) { inherited = true; break; }
          parent = map.nodes.find(node => node.id === parent).parent;
        }
        if (inherited) continue;
        item.dx = Math.max(-10000, Math.min(10000, item.dx + dx * 20));
        item.dy = Math.max(-10000, Math.min(10000, item.dy + dy * 20));
      }
    });
    reveal();
    return;
  }
  const origin = positions.get(selected);
  let nearest, best = Infinity;
  for (const [id, point] of positions) {
    const forward = (point.x - origin.x) * dx + (point.y - origin.y) * dy;
    const across = (point.x - origin.x) * dy - (point.y - origin.y) * dx;
    if (forward > 0 && forward + Math.abs(across) * 2.5 < best) {
      nearest = id;
      best = forward + Math.abs(across) * 2.5;
    }
  }
  if (nearest) select(nearest);
}
function parse(content, maxNodes = mapNodeLimit) {
  const data = JSON.parse(content);
  const validLookupReference = reference => reference &&
    typeof reference.name === 'string' && reference.name.trim() && reference.name.length <= 255 &&
    typeof reference.file === 'string' && /^[a-f0-9-]+\.branch$/.test(reference.file);
  const validVideo = (video) => video && typeof video.url === 'string' && Boolean(parseVideo(video.url)) &&
    (video.thumbnail === undefined || (typeof video.thumbnail === 'string' && video.thumbnail.length <= 200023 &&
      /^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(video.thumbnail)));
  const validNode = (item) => item && typeof item.id === 'string' && item.id.length > 0 && item.id.length <= 120 &&
    typeof item.label === 'string' && item.label.trim() && item.label.length <= 120 &&
    [item.dx, item.dy].every((offset) => Number.isFinite(offset) && Math.abs(offset) <= 10000) &&
    (item.aiMode === undefined || ['generator', 'editor'].includes(item.aiMode)) &&
    (item.aiTopic === undefined || (typeof item.aiTopic === 'string' && item.aiTopic.trim() && item.aiTopic.length <= 500)) &&
    (item.collapsed === undefined || typeof item.collapsed === 'boolean') &&
    (item.tag === undefined || Object.hasOwn(tags, item.tag)) &&
    (item.font === undefined || Object.hasOwn(fonts, item.font)) &&
    (item.fontSize === undefined || (Number.isInteger(item.fontSize) && item.fontSize >= minFont && item.fontSize <= maxFont)) &&
    (item.sources === undefined || (Array.isArray(item.sources) && item.sources.length <= 10 &&
      item.sources.every(url => typeof url === 'string' && url.length <= 2000 && /^https?:\/\//.test(url)))) &&
    (item.fileImport === undefined || (item.fileImport && typeof item.fileImport.name === 'string' &&
      item.fileImport.name.length <= 255 && typeof item.fileImport.file === 'string' &&
      /^[a-f0-9-]+\.(pdf|docx?|xlsx?|pptx?|branch)$/.test(item.fileImport.file))) &&
    (nodeType(item) !== 'file' || item.fileImport !== undefined) &&
    (item.video === undefined || validVideo(item.video)) &&
    (nodeType(item) !== 'video' || item.video !== undefined) &&
    (item.image === undefined || validImage(item.image)) &&
    (nodeType(item) !== 'image' || item.image !== undefined) &&
    (item.type === undefined || nodeTypes.includes(item.type)) &&
    (item.type === 'math' ? mathOperators.includes(item.operator) : item.operator === undefined) &&
    (item.type === 'lookup' ? validLookupReference(item.lookup) && typeof item.lookup.key === 'string' &&
      item.lookup.key.trim() && item.lookup.key.length <= 120 : item.lookup === undefined) &&
    (nodeType(item) !== 'symbol' || item.symbol !== undefined) &&
    (item.symbol === undefined || (typeof item.symbol === 'string' && Object.hasOwn(symbols, item.symbol))) &&
    (item.symbolColor === undefined || (item.symbol !== undefined && typeof item.symbolColor === 'string' && Object.hasOwn(symbolColors, item.symbolColor))) &&
    (item.rich === undefined || (typeof item.rich === 'string' && item.rich.length <= richLimit)) &&
    (item.childNumbering === undefined || numberingSystems.includes(item.childNumbering));
  if (data?.version !== 1 || !layouts.includes(data.layout) || !Array.isArray(data.nodes) ||
      !data.nodes.length || data.nodes.length > maxNodes || !data.nodes.every(validNode) || data.nodes[0].parent !== null) {
    throw new Error('This file is not a supported Branch map.');
  }
  const nodes = data.nodes.map(({ id, parent, label, dx, dy, tag, font, fontSize, rich, collapsed, symbol, symbolColor, type, aiTopic, aiMode, image, video, sources, fileImport, childNumbering, operator, lookup }) => ({
    id, parent, label, dx, dy, tag, font, fontSize, type, aiTopic, aiMode, image, video, sources, fileImport, symbol, symbolColor, childNumbering, operator, lookup, collapsed: collapsed || undefined, rich: rich === undefined ? undefined : sanitizeRich(rich)
  }));
  if (nodes.some(({ rich }) => rich?.length > richLimit)) throw new Error('A rich-text node exceeds the size limit.');
  const byId = new Map(nodes.map((item) => [item.id, item]));
  if (byId.size !== nodes.length) throw new Error('The map contains duplicate node IDs.');
  for (const item of nodes.slice(1)) {
    const seen = new Set();
    let cursor = item;
    while (cursor && cursor !== nodes[0] && !seen.has(cursor.id)) {
      seen.add(cursor.id);
      cursor = byId.get(cursor.parent);
    }
    if (cursor !== nodes[0]) throw new Error('The map contains a disconnected branch or a loop.');
  }
  const result = { layout: data.layout, nodes };
  if (data.lookupReferences !== undefined) {
    if (!Array.isArray(data.lookupReferences) || !data.lookupReferences.every(validLookupReference) ||
        new Set(data.lookupReferences.map(reference => reference.file)).size !== data.lookupReferences.length) {
      throw Error('Invalid lookup references.');
    }
    result.lookupReferences = data.lookupReferences.map(({ file, name }) => ({ file, name }));
  }
  if (data.marks !== undefined) {
    if (!Array.isArray(data.marks) || data.marks.length > 500 ||
        !data.marks.every(mark => mark && Array.isArray(mark.ids) && mark.ids.length &&
          mark.ids.length <= nodes.length && new Set(mark.ids).size === mark.ids.length &&
          mark.ids.every(id => byId.has(id)) && typeof mark.label === 'string' &&
          mark.label.trim() && mark.label.length <= 120 && typeof mark.color === 'string' &&
          mark.color !== 'default' && Object.hasOwn(symbolColors, mark.color))) throw Error('Invalid map marks.');
    if (data.marks.length) result.marks = data.marks.map(({ ids, label, color }) => ({ ids, label, color }));
  }
  if (data.view !== undefined) {
    const view = data.view;
    if (!view || !Number.isFinite(view.zoom) || view.zoom < 0.01 || view.zoom > 2 ||
        ![view.x,view.y].every(value => Number.isFinite(value) && value >= 0 && value <= 100000000)) {
      throw Error('Invalid saved canvas position.');
    }
    result.view = {zoom:view.zoom,x:view.x,y:view.y};
  }
  if(data.queryDescription!==undefined) {
    if(typeof data.queryDescription!=='string'||data.queryDescription.length>12000)throw Error('Invalid document description.');
    result.queryDescription=data.queryDescription;
  }
  if (data.queryHistory !== undefined) {
    const history = data.queryHistory;
    if (!Array.isArray(history) || history.length % 2 || JSON.stringify(history).length > 2000000 ||
        history.some((message, index) => {
          const user = index % 2 === 0;
          return !message || message.role !== (user ? 'user' : 'assistant') ||
            typeof message.text !== 'string' || !message.text.trim() || message.text.length > (user ? 2000 : 12000);
        })) throw Error('Invalid AI Query conversation.');
    result.queryHistory = history.map(({ role, text }) => ({ role, text }));
  }
  if (data.connectors !== undefined) {
    if (!Array.isArray(data.connectors)) throw new Error('The map has invalid connectors.');
    const seen = new Set();
    for (const pair of data.connectors) {
      if (!Array.isArray(pair) || (pair.length !== 2 && pair.length !== 3) ||
          (pair.length === 3 && (typeof pair[2] !== 'string' || pair[2].length > 120)) || pair[0] === pair[1] ||
          !byId.has(pair[0]) || !byId.has(pair[1])) throw new Error('The map has an invalid connector.');
      const key = JSON.stringify(pair.slice(0, 2).sort());
      if (seen.has(key)) throw new Error('The map has duplicate connectors.');
      seen.add(key);
    }
    if (data.connectors.length) result.connectors = data.connectors;
  }
  if (data.doodles !== undefined) {
    let points = 0;
    if (!Array.isArray(data.doodles) || !data.doodles.every((stroke) =>
      stroke && typeof stroke.color === 'string' && /^#[0-9a-f]{6}$/i.test(stroke.color) &&
      Number.isInteger(stroke.width) && stroke.width >= 1 && stroke.width <= 24 &&
      Array.isArray(stroke.points) && stroke.points.length > 0 &&
      (points += stroke.points.length) <= inkPointLimit &&
      stroke.points.every((point) => Array.isArray(point) && point.length === 2 &&
        point.every((value) => Number.isFinite(value) && Math.abs(value) <= maxInkCoordinate))
    )) throw new Error('The map has invalid doodles.');
    if (data.doodles.length) result.doodles = data.doodles;
  }
  return result;
}
function discardOkay() {
  return !dirty() || window.confirm('Discard unsaved changes to this map?');
}
const navigationStack = [];
const forwardNavigationStack = [];
function updateNavigationButtons() {
  const linked=map.nodes.some(item=>nodeType(item)==='file' && item.fileImport?.file.endsWith('.branch'));
  $('back-map').closest('nav').hidden=!(linked || navigationStack.length || forwardNavigationStack.length);
  $('back-map').disabled = !navigationStack.length;
  $('forward-map').disabled = !forwardNavigationStack.length;
}
function captureNavigation() {
  rememberView(false);
  return {map:structuredClone(map),file,clean,selected,selection:[...selectedNodes],
    anchor:selectionAnchor,undo:structuredClone(undo),redo:structuredClone(redo),
    nodeHistory: [...nodeHistory], nodeHistoryIndex};
}
function replace(next, nextFile, keepNavigation = false) {
  if (!keepNavigation) { navigationStack.length = 0; forwardNavigationStack.length = 0; }
  updateNavigationButtons();
  clearTimeout(viewSaveTimer);
  restoringView = true;
  documentVersion++;
  clearTimeout(autosaveTimer);
  toggleDoodle(false);
  map = next;
  file = nextFile;
  clean = JSON.stringify(map);
  selected = map.nodes[0].id;
  nodeHistory = [];
  nodeHistoryIndex = -1;
  selectedNodes = new Set([selected]);
  selectionAnchor = selected;
  pending = null;
  connectorSource = null;
  undo = [];
  redo = [];
  $('search').value = '';
  const view = map.view;
  if (view) scale = view.zoom;
  render();
  if (view) {
    $('viewport').scrollTo(view.x,view.y);
    $('diagram').querySelector('[data-node="' + CSS.escape(selected) + '"]')?.focus({preventScroll:true});
  } else {
    fit();
    reveal();
  }
  restoringView = false;
  clean = JSON.stringify(map);

}
async function openLinkedMap(importFile) {
  if (busy) return;
  busy = true;
  await autosaveInFlight;
  try {
    const opened = await window.branch.readImportedMap(importFile, file);
    const next = parse(opened.content);
    navigationStack.push(captureNavigation());
    forwardNavigationStack.length=0;
    replace(next, opened.file, true);
    await window.branch.rememberOpened(opened.file);
    status('Linked map opened. Use Back to return.');
  } catch(error) { status(error.message); }
  finally { busy=false; if(dirty())scheduleAutosave(); }
}
async function navigateLinkedMap(direction) {
  const source=direction==='back'?navigationStack:forwardNavigationStack;
  const destination=direction==='back'?forwardNavigationStack:navigationStack;
  if (busy || !source.length) return;
  busy=true;
  await autosaveInFlight;
  try {
    const next=source[source.length-1];
    await window.branch.activateNavigation(next.file);
    destination.push(captureNavigation());
    source.pop();
    replace(next.map,next.file,true);
    clean=next.clean;
    selected=next.selected;
    selectedNodes=new Set(next.selection);
    selectionAnchor=next.anchor;
    nodeHistory = next.nodeHistory;
    nodeHistoryIndex = next.nodeHistoryIndex;
    undo=next.undo; redo=next.redo;
    render();
    status(direction==='back'?'Returned to previous map.':'Opened next map.');
  } catch(error) { status(error.message); }
  finally { busy=false; if(dirty())scheduleAutosave(); }
}
function backToMap() { return navigateLinkedMap('back'); }
function forwardToMap() { return navigateLinkedMap('forward'); }
$('back-map').onclick=backToMap;
$('forward-map').onclick=forwardToMap;
let saveToastTimer;
function showSaveToast() {
  const toast = $('save-toast');
  clearTimeout(saveToastTimer);
  toast.textContent = 'File saved.';
  toast.classList.add('visible');
  saveToastTimer = setTimeout(() => {
    toast.classList.remove('visible');
    toast.textContent = '';
  }, 3000);
}
async function fileAction(action, recentFile) {
  if (busy) return;
  busy = true;
  await autosaveInFlight;
  try {
    if (action === 'new' && discardOkay()) {
      replace({ layout: 'balanced', nodes: [node('root', null, 'Untitled map')] }, null);
      edit('edit');
      status('New map.');
    }
    if ((action === 'open' || action === 'open-recent') && discardOkay()) {
      const opened = action === 'open-recent' ? await window.branch.openRecent(recentFile) : await window.branch.open();
      if (opened) {
        replace(parse(opened.content), opened.file);
        $('recents-dialog').close();
        status('Map opened.');
        await window.branch.rememberOpened(opened.file);
      }
    }
    if (action === 'save' || action === 'save-as') {
      rememberView(false);
      const snapshot = JSON.stringify(map);
      const saved = await window.branch.save(JSON.stringify({ version: 1, ...map }, null, 2), file, action === 'save-as');
      if (saved) {
        file = saved;
        clean = snapshot;
        $('document').textContent = map.nodes[0].label + (dirty() ? ' •' : '');
        status('Map saved.');
        showSaveToast();
      }
    }
    if (action === 'pdf' && await window.branch.pdf(map.nodes[0].label)) status('PDF exported.');
  } catch (error) {
    if (action === 'open-recent') $('recents-message').textContent = 'Could not open this map. It may have moved, been deleted, or contain invalid data.';
    status(error.message);
  } finally {
    busy = false;
    if (dirty()) scheduleAutosave();
  }
}
let recentMaps = [];
function filterRecentMaps() {
  const query = $('recents-search').value.trim().toLocaleLowerCase();
  const terms = query.split(/\s+/);
  const matching = recentMaps.filter(file => terms.every(term => file.toLocaleLowerCase().includes(term)));
  $('recent-list').replaceChildren();
  for (const file of matching) {
    const button = document.createElement('button');
    button.className = 'recent-map';
    const name = document.createElement('strong');
    name.textContent = file.split(/[\\/]/).at(-1);
    const location = document.createElement('span');
    location.textContent = file;
    button.append(name, location);
    button.onclick = () => fileAction('open-recent', file);
    $('recent-list').append(button);
  }
  $('recents-message').textContent = !recentMaps.length ? 'No recent maps yet.' :
    !matching.length ? 'No matching maps.' :
    query ? matching.length + ' of ' + recentMaps.length + ' recent maps' : '';
}
$('recents-search').oninput = filterRecentMaps;
$('recents-search').onkeydown = event => {
  if (event.key === 'Enter' && !event.isComposing) {
    event.preventDefault();
    $('recent-list').querySelector('button')?.click();
  }
};
$('recents').onclick = async () => {
  if (busy || document.querySelector('dialog[open]')) return;
  recentMaps = [];
  $('recents-search').value = '';
  $('recent-list').replaceChildren();
  $('recents-message').textContent = 'Loading recent maps…';
  $('recents-dialog').showModal();
  $('recents-search').focus();
  try {
    recentMaps = await window.branch.recents();
    filterRecentMaps();
  } catch {
    $('recents-message').textContent = 'Could not load recent maps.';
  }
};
for (const action of ['new', 'open', 'save', 'save-as', 'pdf']) $(action).onclick = () => fileAction(action);
document.querySelectorAll('[data-action]').forEach((button) => {
  button.onclick = () => act(button.dataset.action);
});
let multiClickNode = null;
$('diagram').onclick = (event) => {
  if (doodling) return;
  if (groupMemberPick) {
    const target = event.target.closest('[data-node]');
    if (target) {
      if (selectedNodes.size && (mac ? event.metaKey : event.ctrlKey)) toggleNodeSelection(target.dataset.node);
      else select(target.dataset.node, true, event.shiftKey && selectedNodes.size > 0);
    }
    return;
  }
  const imported = event.target.closest('[data-import-file]');
  if (imported) {
    select(imported.closest('[data-node]').dataset.node);
    if(imported.dataset.importFile.endsWith('.branch')) {
      openLinkedMap(imported.dataset.importFile);
      return;
    }
    window.branch.openImport(imported.dataset.importFile, file).catch(() => status('Could not open the imported file. It may be missing or no app is assigned.'));
    return;
  }
  const source = event.target.closest('[data-source-url]');
  if (source) {
    select(source.closest('[data-node]').dataset.node);
    window.branch.openSource(source.dataset.sourceUrl).catch(() => status('Could not open source.'));
    return;
  }
  const play = event.target.closest('[data-video-url]');
  if (play) {
    select(play.closest('[data-node]').dataset.node);
    window.branch.playVideo(play.dataset.videoUrl).catch(() => status('Could not open the video player.'));
    return;
  }
  const button = event.target.closest('[data-node]');
  if (button) {
    if (event.detail < 2) multiClickNode = selectedNodes.size > 1 ? button.dataset.node : null;
    if (mac ? event.metaKey : event.ctrlKey) toggleNodeSelection(button.dataset.node);
    else select(button.dataset.node, true, event.shiftKey);
  }
};
$('diagram').ondblclick = (event) => {
  if (doodling || groupMemberPick) return;
  if (multiClickNode === event.target.closest('[data-node]')?.dataset.node) {
    multiClickNode = null;
    return status('Select one node to edit.');
  }
  if (event.target.closest('[data-node]')) edit('edit');
};
function relayout() {
  commit(() => {
    map.layout = $('layout').value;
    for (const item of map.nodes) item.dx = item.dy = 0;
  });
  fit();
  status('Layout applied.');
}
$('layout').onchange = relayout;
$('relayout').onclick = relayout;
$('fit').onclick = () => { fit(); reveal(); };
$('search').oninput = () => updateSearch(true);
$('prev').onclick = () => findNext(-1);
$('next').onclick = () => findNext(1);
let zoomTarget;
function zoom(factor) {
  const target = Math.min(2, Math.max(0.01, (focusFrame !== undefined && zoomTarget !== undefined ? zoomTarget : scale) * factor));
  cancelFocusAnimation();
  zoomTarget = target;
  const viewport = $('viewport');
  const startScale = scale;
  const startLeft = viewport.scrollLeft;
  const startTop = viewport.scrollTop;
  const centerX = startLeft / startScale;
  const centerY = startTop / startScale;
  const start = performance.now();
  const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 220;
  function step(now) {
    const progress = duration ? Math.min(1, (now - start) / duration) : 1;
    const eased = 1 - Math.pow(1 - progress, 3);
    scale = startScale + (target - startScale) * eased;
    sizeDiagram();
    viewport.scrollTo(centerX * scale, centerY * scale);
    if (progress < 1) focusFrame = requestAnimationFrame(step);
    else {
      focusFrame = undefined;
      zoomTarget = undefined;
    }
  }
  focusFrame = requestAnimationFrame(step);
}
$('minus').onclick = () => zoom(1 / 1.2);
$('plus').onclick = () => zoom(1.2);
const viewport = $('viewport');
viewport.addEventListener('scroll', scheduleViewSave, {passive:true});
viewport.addEventListener('wheel', (event) => {
  cancelFocusAnimation();
  zoomTarget = undefined;
  // Chromium delivers desktop trackpad pinches as Control-modified wheel events.
  if (!event.ctrlKey) return;
  event.preventDefault();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
  const nextScale = Math.min(2, Math.max(0.01, scale * Math.exp(-event.deltaY * unit / 100)));
  if (nextScale === scale) return;
  const bounds = viewport.getBoundingClientRect();
  // The diagram starts half a viewport from the scrollable area's top-left.
  const x = event.clientX - bounds.left - viewport.clientWidth / 2;
  const y = event.clientY - bounds.top - viewport.clientHeight / 2;
  const ratio = nextScale / scale;
  const left = (viewport.scrollLeft + x) * ratio - x;
  const top = (viewport.scrollTop + y) * ratio - y;
  scale = nextScale;
  sizeDiagram();
  viewport.scrollTo(left, top);
}, { passive: false });
viewport.addEventListener('pointerdown', cancelFocusAnimation);
function inkPath(stroke) {
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('stroke', stroke.color);
  path.setAttribute('stroke-width', stroke.width);
  updateInkPath(path, stroke.points);
  return path;
}
function updateInkPath(path, points) {
  const root = positions.get(map.nodes[0].id);
  const vertices = points.map(([x, y]) => (root.x + x) + ' ' + (root.y + y));
  if (vertices.length === 1) vertices.push(vertices[0]);
  path.setAttribute('d', 'M ' + vertices.join(' L '));
}
// Clip each ink segment against the area swept by the circular eraser.
function eraseStroke(stroke, from, to, radius) {
  const dx = to[0] - from[0], dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  const cos = length ? dx / length : 1, sin = length ? dy / length : 0;
  const local = ([x, y]) => {
    x -= from[0];
    y -= from[1];
    return [x * cos + y * sin, y * cos - x * sin];
  };
  const reach = radius + stroke.width / 2;
  const inside = (x, y) => Math.hypot(x - Math.max(0, Math.min(length, x)), y) < reach;
  const { points } = stroke;
  if (points.length === 1) return inside(...local(points[0])) ? [] : [stroke];
  const parts = [];
  let fragment = null;
  let changed = false;
  for (let i = 1; i < points.length; i++) {
    const start = points[i - 1], end = points[i];
    const [x, y] = local(start), [endX, endY] = local(end);
    const vx = endX - x, vy = endY - y;
    const cuts = [0, 1];
    const addCut = (t) => { if (t > 0 && t < 1) cuts.push(t); };
    if (vy) {
      addCut((reach - y) / vy);
      addCut((-reach - y) / vy);
    }
    const speed = vx * vx + vy * vy;
    if (speed) for (const center of [0, length]) {
      const projection = (center - x) * vx - y * vy;
      const delta = projection ** 2 - speed * ((x - center) ** 2 + y ** 2 - reach ** 2);
      if (delta <= 0) continue;
      const offset = Math.sqrt(delta);
      addCut((projection - offset) / speed);
      addCut((projection + offset) / speed);
    }
    cuts.sort((a, b) => a - b);
    const pointAt = (t) => t === 0 ? start : t === 1 ? end :
      [start[0] + t * (end[0] - start[0]), start[1] + t * (end[1] - start[1])];
    for (let j = 1; j < cuts.length; j++) {
      const left = cuts[j - 1], right = cuts[j];
      if (right - left < 1e-9) continue;
      const mid = (left + right) / 2;
      if (inside(x + mid * vx, y + mid * vy)) {
        changed = true;
        fragment = null;
      } else {
        if (!fragment) {
          fragment = [pointAt(left)];
          parts.push(fragment);
        }
        // Internal cuts can come from the unused side of an endpoint circle.
        const nextMid = (right + (cuts[j + 1] ?? right)) / 2;
        if (right === 1 || inside(x + nextMid * vx, y + nextMid * vy)) fragment.push(pointAt(right));
      }
    }
  }
  return changed ? parts.map((points) => ({ ...stroke, points })) : [stroke];
}
function previewErase(event) {
  const point = inkPoint(event);
  const previous = erasePass.last ?? point;
  erasePass.last = point;
  const updated = erasePass.strokes.flatMap((stroke) => eraseStroke(stroke, previous, point, 12 / scale));
  if (updated.length === erasePass.strokes.length &&
      updated.every((stroke, i) => stroke === erasePass.strokes[i])) return;
  if (updated.reduce((sum, stroke) => sum + stroke.points.length, 0) > inkPointLimit) {
    status('The drawing is too detailed to split this stroke.');
    return;
  }
  erasePass.strokes = updated;
  $('ink').replaceChildren(...updated.map(inkPath));
}
function stopErase() {
  if (!erasePass) return;
  const { id } = erasePass;
  erasePass = null;
  $('ink').replaceChildren(...(map.doodles ?? []).map(inkPath));
  if (viewport.hasPointerCapture(id)) viewport.releasePointerCapture(id);
}
function setEraser(enabled) {
  stopErase();
  erasing = enabled;
  $('erase-doodle').setAttribute('aria-pressed', enabled);
  viewport.classList.toggle('erasing', enabled);
  if (enabled) status('Drag the eraser over your drawing.');
}
function toggleDoodle(enabled) {
  if (!enabled) setEraser(false);
  if (drawing) {
    const { id, path } = drawing;
    drawing = null;
    path.remove();
    if (viewport.hasPointerCapture(id)) viewport.releasePointerCapture(id);
  }
  doodling = enabled;
  viewport.classList.toggle('doodling', enabled);
  $('doodle-panel').hidden = !enabled;
  $('doodle').setAttribute('aria-pressed', enabled);
  if (enabled) status('Draw on the canvas. Press ' + shortcutLabel('doodle') + ' or Esc to finish.');
}
$('erase-doodle').onclick = () => { setEraser(!erasing); reveal(); };
$('finish-doodle').onclick = () => { toggleDoodle(false); reveal(); };
$('ink-width').oninput = () => { $('ink-width-value').value = $('ink-width').value + ' px'; };
function inkPoint(event) {
  const origin = $('diagram').getBoundingClientRect();
  const root = positions.get(map.nodes[0].id);
  return [ (event.clientX - origin.left) / scale - root.x,
    (event.clientY - origin.top) / scale - root.y ].map((value) =>
    Math.max(-maxInkCoordinate, Math.min(maxInkCoordinate, Math.round(value * 10) / 10))
  );
}
function addInkPoint(event) {
  const point = inkPoint(event);
  const last = drawing.stroke.points.at(-1);
  if (drawing.stroke.points.length >= drawing.remaining) return;
  if (!last || Math.hypot(point[0] - last[0], point[1] - last[1]) >= 1 / scale) {
    drawing.stroke.points.push(point);
  }
}
let pan = null;
viewport.addEventListener('pointerdown', (event) => {
  if (event.button !== 0 || drawing || erasePass || pan) return;
  if (doodling) {
    event.preventDefault();
    if (erasing) {
      erasePass = { id: event.pointerId, strokes: map.doodles ?? [] };
      viewport.setPointerCapture(event.pointerId);
      previewErase(event);
      return;
    }
    const remaining = inkPointLimit - (map.doodles ?? []).reduce((sum, stroke) => sum + stroke.points.length, 0);
    if (!remaining) return status('This map has reached its drawing limit. Undo a stroke to make room.');
    const stroke = { color: $('ink-color').value, width: Number($('ink-width').value), points: [] };
    drawing = { id: event.pointerId, stroke, remaining };
    addInkPoint(event);
    drawing.path = inkPath(stroke);
    $('ink').append(drawing.path);
    viewport.setPointerCapture(event.pointerId);
    $('diagram').querySelector('.selected')?.focus({ preventScroll: true });
    return;
  }
  if (event.target.closest('.node')) return;
  event.preventDefault();
  viewport.setPointerCapture(event.pointerId);
  pan = { id: event.pointerId, x: event.clientX, y: event.clientY,
    left: viewport.scrollLeft, top: viewport.scrollTop };
  viewport.classList.add('panning');
  $('diagram').querySelector('.selected')?.focus({ preventScroll: true });
});
viewport.addEventListener('pointermove', (event) => {
  if (erasePass?.id === event.pointerId) return previewErase(event);
  if (drawing?.id === event.pointerId) {
    addInkPoint(event);
    updateInkPath(drawing.path, drawing.stroke.points);
    return;
  }
  if (pan?.id !== event.pointerId) return;
  viewport.scrollTo(pan.left + pan.x - event.clientX, pan.top + pan.y - event.clientY);
});
viewport.addEventListener('pointerup', (event) => {
  let change;
  if (erasePass?.id === event.pointerId) {
    previewErase(event);
    const { strokes } = erasePass;
    erasePass = null;
    if (strokes === map.doodles || (!map.doodles && !strokes.length)) return;
    change = () => {
      if (strokes.length) map.doodles = strokes;
      else delete map.doodles;
    };
  } else {
    if (drawing?.id !== event.pointerId) return;
    addInkPoint(event);
    const { stroke } = drawing;
    drawing = null;
    change = () => { (map.doodles ??= []).push(stroke); };
  }
  const root = positions.get(map.nodes[0].id);
  const { scrollLeft, scrollTop } = viewport;
  commit(change);
  const nextRoot = positions.get(map.nodes[0].id);
  viewport.scrollTo(scrollLeft + (nextRoot.x - root.x) * scale, scrollTop + (nextRoot.y - root.y) * scale);
  $('diagram').querySelector('.selected')?.focus({ preventScroll: true });
});
viewport.addEventListener('lostpointercapture', (event) => {
  if (erasePass?.id === event.pointerId) stopErase();
  if (drawing?.id === event.pointerId) {
    drawing.path.remove();
    drawing = null;
  }
  if (pan?.id !== event.pointerId) return;
  pan = null;
  viewport.classList.remove('panning');
});
let lastViewportSize;
new ResizeObserver(() => {
  const size = { width: viewport.clientWidth, height: viewport.clientHeight };
  if (!lastViewportSize || size.width !== lastViewportSize.width || size.height !== lastViewportSize.height) {
    lastViewportSize = size;
    sizeDiagram();
  }
}).observe(viewport);
window.addEventListener('beforeunload', (event) => {
  rememberView(false);
  if (dirty()) {
    event.preventDefault();
    event.returnValue = false;
  }
});
const sidebarToggle = $('sidebar-toggle');
const sidebar = $('map-tools');
sidebarToggle.onclick = () => {
  const collapsed = sidebar.hidden = !sidebar.hidden;
  sidebar.parentElement.classList.toggle('sidebar-collapsed', collapsed);
  sidebarToggle.setAttribute('aria-expanded', String(!collapsed));
  const label = collapsed ? 'Expand sidebar' : 'Collapse sidebar';
  sidebarToggle.setAttribute('aria-label', label);
  sidebarToggle.title = label;
  sidebarToggle.textContent = collapsed ? '›' : '‹';
};
$('undo-action').onclick = () => restore(undo, redo);
$('redo-action').onclick = () => restore(redo, undo);
$('open-about').onclick = () => $('about').showModal();
let zoomEntryTimer;
const zoomDialog = $('zoom-dialog');
const zoomPercent = $('zoom-percent');
function applyZoomEntry() {
  clearTimeout(zoomEntryTimer);
  if (!zoomDialog.open) return;
  const value = Number(zoomPercent.value);
  if (!/^\d{2,3}$/.test(zoomPercent.value) || value < 10 || value > 100) return;
  scale = value / 100;
  sizeDiagram();
  zoomDialog.close();
  reveal(false);
  status('Zoom ' + value + '%.');
}
function openZoomEntry() {
  zoomPercent.value = '';
  zoomDialog.showModal();
  zoomPercent.focus();
}
zoomPercent.oninput = () => {
  clearTimeout(zoomEntryTimer);
  zoomPercent.value = zoomPercent.value.replace(/\D/g, '');
  if (zoomPercent.value === '100') applyZoomEntry();
  else zoomEntryTimer = setTimeout(applyZoomEntry, 800);
};
zoomPercent.onkeydown = (event) => {
  if (event.key === 'Enter') { event.preventDefault(); applyZoomEntry(); }
};
zoomDialog.onclose = () => clearTimeout(zoomEntryTimer);
document.addEventListener('keydown', (event) => {
  if (!matchesShortcut(event, 'zoomIn') && !matchesShortcut(event, 'zoomOut')) {
    cancelFocusAnimation();
    zoomTarget = undefined;
  }
  if (document.querySelector('dialog[open]') || event.isComposing) return;
  if (groupMemberPick) {
    if (event.key === 'Enter' || event.key === 'Escape') {
      event.preventDefault();
      if (!event.repeat) finishGroupMemberPick(event.key === 'Enter');
      return;
    }
    if (!event.key.startsWith('Arrow') || event.ctrlKey || event.metaKey || event.altKey) return;
  }
  const is = (action) => matchesShortcut(event, action);
  const globalActions = {
    copy: () => copyTree(false),
    cut: () => copyTree(true),
    find: () => { $('search').focus(); $('search').select(); },
    undo: () => restore(undo, redo),
    redo: () => restore(redo, undo),
    save: () => fileAction('save'),
    saveAs: () => fileAction('save-as'),
    open: () => fileAction('open'),
    new: () => fileAction('new'),
    zoomIn: () => zoom(1.2),
    zoomOut: () => zoom(1 / 1.2)
  };
  const editingText = event.target.matches('input, textarea, [contenteditable]');
  const globalAction = (!editingText || event.ctrlKey || event.metaKey)
    ? Object.keys(globalActions).find(action => !(editingText && ['copy', 'cut'].includes(action)) && is(action)) : undefined;
  if (globalAction) {
    event.preventDefault();
    globalActions[globalAction]();
    return;
  }
  if (event.target === $('search')) {
    if (is('nextMatch') || is('previousMatch')) {
      event.preventDefault();
      findNext(is('previousMatch') ? -1 : 1);
    }
    if (is('cancel')) { $('search').value = ''; updateSearch(); reveal(); }
    return;
  }
  if (is('cancel') && doodling) {
    toggleDoodle(false);
    reveal();
    status('Drawing mode off.');
    return;
  }
  if (is('cancel') && (pending || connectorSource)) {
    const wasConnecting = connectorSource !== null;
    pending = null;
    connectorSource = null;
    highlight();
    status(wasConnecting ? 'Connector canceled.' : 'Cut canceled.');
    return;
  }
  if (event.target.matches('input, select, textarea, [contenteditable]')) return;
  const hierarchyAction = ['goParent', 'goFirstChild', 'goNextSibling', 'goPreviousSibling'].find(is);
  const historyAction = ['nodeBack', 'nodeForward'].find(is);
  if (hierarchyAction || historyAction) {
    event.preventDefault();
    if (!busy) {
      if (hierarchyAction) navigateHierarchy(hierarchyAction);
      else navigateNodeHistory(historyAction === 'nodeBack' ? -1 : 1);
    }
    return;
  }
  if (event.target.matches('button:not(.node)') &&
      ['Enter', ' '].includes(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) return;
  if (is('zoomTo')) {
    event.preventDefault();
    if (!event.repeat) openZoomEntry();
    return;
  }
  if (connectorSource && is('confirmConnector')) {
    event.preventDefault();
    if (!event.repeat) finishConnector();
    return;
  }
  if (event.shiftKey && !event.metaKey && !event.ctrlKey && !event.altKey && event.key.startsWith('Arrow')) {
    event.preventDefault();
    const siblings = selectionOrder(nodeDepth(selected));
    const step = ['ArrowLeft', 'ArrowUp'].includes(event.key) ? -1 : 1;
    const next = siblings[siblings.findIndex(node => node.id === selected) + step];
    if (next) select(next.id, true, true);
    return;
  }
  const action = ['child', 'parent', 'sibling', 'rich', 'edit', 'delete', 'splice', 'copy', 'cut', 'connect', 'collapse', 'numberChildren', 'mark', 'groups', 'lookupReferences', 'symbol', 'doodle', 'level1', 'level2', 'level3', 'focus', 'siblingBack', 'siblingForward', 'aiQuery', 'relations'].find(is);
  if (action) {
    event.preventDefault();
    if (!event.repeat) act(action);
  } else if (is('navigate') || is('move')) {
    event.preventDefault();
    navigate(event.key, is('move'));
  } else if (is('fit')) fit();
});
render();
fit();
reveal();

async function restoreLastMap() {
  busy = true;
  try {
    const opened = await window.branch.restore();
    if (opened && !dirty()) {
      replace(parse(opened.content), opened.file);
      status('Last map reopened.');
      await window.branch.rememberOpened(opened.file);
    }
  } catch {
    status('Last map could not be reopened.');
  } finally {
    busy = false;
  }
}
restoreLastMap();
