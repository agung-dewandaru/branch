const $ = (id) => document.getElementById(id);
const mac = navigator.platform.includes('Mac');
const modifier = mac ? '⌘' : 'Ctrl';
let shortcuts = structuredClone(keymap);
function shortcutLabel(action) {
  return shortcuts[action][0].replace('Mod', modifier).replace('Meta', '⌘');
}
function updateShortcutLabels() {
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
}
function filterSymbols() {
  const query = $('symbol-search').value.trim().toLowerCase();
  const terms = query.split(/\s+/);
  let hasMatch = false;
  for (const choice of $('symbol-options').children) {
    choice.hidden = !terms.every((term) => choice.dataset.search.includes(term));
    hasMatch ||= !choice.hidden;
  }
  $('symbol-empty').hidden = hasMatch;
}
$('symbol-search').oninput = filterSymbols;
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
const layouts = ['balanced', 'right', 'down'];
const node = (id, parent, label) => ({ id, parent, label, dx: 0, dy: 0 });
let map = {
  layout: 'balanced',
  nodes: [
    node('root', null, 'Studio project'), node('ideas', 'root', 'Explore'),
    node('plan', 'root', 'Plan'), node('build', 'root', 'Make'),
    node('review', 'root', 'Review'), node('references', 'ideas', 'Collect references'),
    node('questions', 'ideas', 'List open questions'), node('scope', 'plan', 'Set the scope'),
    node('milestones', 'plan', 'Pick milestones'), node('draft', 'build', 'First draft'),
    node('feedback', 'review', 'Gather feedback')
  ]
};
let selected = 'root';
let pending = null;
let connectorSource = null;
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
function commit(change) {
  undo.push({ map: structuredClone(map), selected });
  if (undo.length > 100) undo.shift();
  redo = [];
  change();
  render();
  scheduleAutosave();
}
function restore(from, to) {
  if (!from.length) return;
  to.push({ map, selected });
  ({ map, selected } = from.pop());
  pending = null;
  connectorSource = null;
  render();
  reveal();
  scheduleAutosave();
}

const nodeTypes = ['simple', 'rich', 'symbol', 'image', 'video'];
function nodeType(item) {
  return item.type ?? (item.rich !== undefined ? 'rich' : item.symbol !== undefined ? 'symbol' : 'simple');
}
function nodeElement(item, color) {
  const type = nodeType(item);
  const [fill, border] = item.tag ? tags[item.tag].slice(1) : palettes[Math.max(0, color)];
  const element = document.createElement('div');
  element.className = 'node';
  element.classList.toggle('root', item.parent === null);
  element.classList.toggle('tagged', Boolean(item.tag));
  element.classList.toggle('rich', type === 'rich');
  element.setAttribute('role', 'button');
  element.setAttribute('aria-label', item.label);
  element.dataset.node = item.id;
  element.style.setProperty('--fill', fill);
  element.style.setProperty('--border', border);
  element.style.setProperty('--node-font', fonts[item.font ?? 'default'][1]);
  element.style.setProperty('--node-size', (item.fontSize ?? 14) + 'px');
  if (type === 'video') {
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
    label.textContent = item.label;
    element.append(preview, label);
  } else if (type === 'image') {
    element.classList.add('image-node');
    const picture = document.createElement('img');
    picture.src = item.image.data;
    picture.width = item.image.width;
    picture.height = item.image.height;
    picture.alt = '';
    const label = document.createElement('span');
    label.textContent = item.label;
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
    label.textContent = item.label;
    line.append(icon, label);
    element.append(line);
  } else if (type === 'simple') element.textContent = item.label;
  else {
    const title = document.createElement('span');
    title.className = 'node-title';
    title.textContent = item.label;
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
    element.setAttribute('aria-label', item.label + ', ' + childCount + ' collapsed children');
  }
  return element;
}
function geometry() {
  const vertical = map.layout === 'down';
  const root = map.nodes[0];
  const visible = [root];
  const visibleChildren = (item) => item.collapsed ? [] : children(item.id);
  for (const item of visible) visible.push(...visibleChildren(item));
  const elements = visible.map((item) => {
    const element = nodeElement(item, 0);
    const w = nodeType(item) === 'video' ? 290 : nodeType(item) === 'image' ? 226 : nodeType(item) === 'rich' ? 260 : item.parent === null ? 180 : 156;
    element.classList.add('node-measure');
    element.style.width = w + 'px';
    return { item, element, w };
  });
  const measure = document.createElement('div');
  measure.append(...elements.map(({ element }) => element));
  document.body.append(measure);
  const sizes = new Map(elements.map(({ item, element, w }) => [item.id, { w, h: Math.max(48, Math.ceil(element.getBoundingClientRect().height)) }]));
  measure.remove();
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
  const placed = [{ item: root, x: root.dx, y: root.dy, color: -1, ...sizes.get(root.id) }];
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
function render() {
  const previousLayout = captureLayout();
  cancelFocusAnimation();
  $('undo-action').disabled = !undo.length;
  $('redo-action').disabled = !redo.length;
  positions = geometry();
  if (pending && !positions.has(pending)) pending = null;
  if (connectorSource && !positions.has(connectorSource)) connectorSource = null;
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
      const d = map.layout === 'down'
        ? `M ${parent.x} ${parent.y} C ${parent.x} ${(parent.y + y) / 2} ${x} ${(parent.y + y) / 2} ${x} ${y}`
        : `M ${parent.x} ${parent.y} C ${(parent.x + x) / 2} ${parent.y} ${(parent.x + x) / 2} ${y} ${x} ${y}`;
      path.setAttribute('d', d);
      path.setAttribute('fill', 'none');
      path.setAttribute('stroke', border);
      path.setAttribute('stroke-width', '2');
      edges.append(path);
    }
    const button = nodeElement(item, color);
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
  $('count').textContent = map.nodes.length + (map.nodes.length === 1 ? ' node' : ' nodes');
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
  const affected = includeDescendants ? descendants(selected) : new Set([selected]);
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
  const connected = new Set();
  for (const [source, destination] of map.connectors ?? []) {
    if (source === selected) connected.add(destination);
    if (destination === selected) connected.add(source);
  }
  for (const path of $('edges').querySelectorAll('.connector')) {
    path.classList.toggle('active-connector', path.dataset.source === selected || path.dataset.destination === selected);
  }
  updateProperties();
  $('connect').setAttribute('aria-pressed', connectorSource !== null);
  for (const button of $('diagram').querySelectorAll('.node')) {
    const id = button.dataset.node;
    button.classList.toggle('selected', id === selected);
    button.classList.toggle('connected', connected.has(id));
    button.classList.toggle('pending', id === pending || id === connectorSource);
    button.classList.toggle('match', matches.includes(id));
    button.tabIndex = id === selected ? 0 : -1;
    button.setAttribute('aria-pressed', id === selected);
  }
}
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
function select(id, focus = true) {
  selected = id;
  updateSearch();
  reveal(focus);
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
  if (editorType !== 'image' || event.target.matches('input:not([type="file"]), textarea, [contenteditable]')) return;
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
const editorTypes = [...nodeTypes, 'ai'];
let editorType = 'simple';
let videoPreparing = false;
let aiConfigured = false;
let generating = false;
function updateAIControls() {
  const topic = $('ai-topic');
  topic.placeholder = aiConfigured ? 'Enter a topic' : 'set the AI key from settings panel first.';
  topic.disabled = !aiConfigured;
  $('apply-node').disabled = editorType === 'ai' && !aiConfigured;
}
window.branch.hasAIKey().then((available) => {
  aiConfigured = available;
  updateAIControls();
}).catch(() => updateAIControls());

function selectedAIMode() {
  return $('ai-mode-options').querySelector('input:checked').value;
}
function updateAIMode() {
  const editing = selectedAIMode() === 'editor';
  $('ai-topic-label').textContent = editing ? 'Edit instructions' : 'Topic';
  $('ai-mode-description').textContent = editing
    ? 'Edit the current tree. Instructions, subtree text, symbols, and colors are sent to OpenAI.'
    : 'Generate a fresh tree from the topic. Only the topic is sent to OpenAI. All existing descendants are replaced.';
}
$('ai-mode-options').onchange = updateAIMode;
async function generateChildren(parent, dialog, replaceChildren) {
  const topic = $('ai-topic').value.trim();
  const mode = selectedAIMode();
  if (!topic || generating) return;
  if (mode === 'generator' && topic.length > 120) {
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
    const previous = new Map(map.nodes.filter(({ id }) => removed.has(id)).map(item => [item.id, item]));
    const automaticColors = ['green', 'amber', 'violet', 'rose'];
    const topBranches = children(map.nodes[0].id);
    function displayedColor(item) {
      if (item.tag && item.tag !== 'default') return item.tag;
      if (item.parent === null) return 'default';
      let branch = item;
      while (branch.parent !== map.nodes[0].id) {
        branch = map.nodes.find(({ id }) => id === branch.parent);
      }
      return automaticColors[topBranches.indexOf(branch) % automaticColors.length];
    }
    const serialize = (item) => ({
      id: item.id, label: item.label, type: nodeType(item),
      tag: item.tag ?? 'default', displayedColor: displayedColor(item),
      body: item.rich ?? null, symbol: item.symbol ?? null, mediaUrl: item.video?.url ?? null,
      children: children(item.id).map(serialize)
    });
    const context = { root: { id: parent.id, label: parent.label }, nodes: children(parent.id).map(serialize), count: removed.size };
    const branches = await window.branch.generateTree(topic, 500 - map.nodes.length + removed.size, mode === 'editor' ? context : undefined, mode);
    const generated = [];
    for (const branch of branches) {
      const original = previous.get(branch.id);
      const item = original ? structuredClone(original) : node(crypto.randomUUID(), parent.id, branch.label);
      item.label = branch.label;
      item.parent = parent.id;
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
        const remote = await window.branch.fetchImage(branch.mediaUrl);
        item.image = await compressNodeImage(new Blob([remote.bytes], { type: remote.type }));
        item.type = 'image';
      }
      generated.push(item);
    }
    branches.forEach((branch, i) => {
      if (branch.parent !== null) generated[i].parent = generated[branch.parent].id;
    });
    commit(() => {
      if (mode === 'generator') parent.label = topic;
      parent.aiTopic = topic;
      parent.aiMode = mode;
      delete parent.collapsed;
      pending = null;
      connectorSource = null;
      const retained = new Set(generated.map(({ id }) => id));
      const deleted = new Set([...removed].filter(id => !retained.has(id)));
      removeNodes(deleted);
      map.nodes = map.nodes.filter(({ id }) => !removed.has(id));
      map.nodes.push(...generated);
    });
    dialog.close();
    reveal();
    status('Updated subtree with ' + generated.length + ' nodes. ' + shortcutLabel('undo') + ' to undo.');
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
  editorType = type;
  for (const name of editorTypes) {
    const active = name === type;
    $(name + '-fields').hidden = !active;
    const tab = $(name + '-node-tab');
    tab.setAttribute('aria-selected', active);
    tab.tabIndex = active ? 0 : -1;
  }
  $('editor').classList.toggle('rich-editor', type === 'rich');
  $('node-name-field').hidden = type === 'ai';
  $('label').disabled = type === 'ai';
  $('ai-topic').required = type === 'ai';
  updateAIControls();
}
for (const [index, type] of editorTypes.entries()) {
  const tab = $(type + '-node-tab');
  tab.onclick = () => selectEditorType(type);
  tab.onkeydown = (event) => {
    const tabs = $('ai-node-tab').hidden ? nodeTypes : editorTypes;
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
  const dialog = $('editor');
  const existing = current();
  if (kind !== 'edit' && map.nodes.length >= 500) return status('This map has reached the 500-node limit.');
  const editing = kind === 'edit';
  imageRequest++;
  imageLoading = false;
  $('video-url').value = editing ? existing.video?.url ?? '' : '';
  $('video-message').textContent = '';
  imageDraft = editing ? existing.image : undefined;
  $('image-file').value = '';
  $('image-message').textContent = '';
  showImageDraft();
  $('ai-node-tab').hidden = kind === 'sibling';
  const replaceChildren = editing || existing.aiTopic !== undefined;
  $('ai-mode-options').querySelector('[value="' + (existing.aiMode ?? 'generator') + '"]').checked = true;
  updateAIMode();
  $('ai-topic').value = existing.aiTopic ?? (editing ? existing.label : '');
  $('ai-replace-note').hidden = !replaceChildren || !children(existing.id).length;
  $('ai-note').textContent = '';
  dialog.oncancel = (event) => { if (generating || videoPreparing) event.preventDefault(); };
  const initialType = editing
    ? nodeType(existing)
    : nodeTypes.includes(kind) ? kind : 'simple';
  $('editor-title').textContent = editing ? 'Edit node' : kind === 'sibling' ? 'Add sibling' : 'Add child';
  $('symbol-search').value = '';
  filterSymbols();
  const choice = (editing && existing.symbol) || 'star';
  $('symbol-options').querySelector('[value="' + choice + '"]').checked = true;
  $('symbol-color').value = (editing && existing.symbolColor) || 'default';
  $('symbol-color').onchange();
  selectEditorType(initialType);
  $('rich-body').innerHTML = kind === 'edit' ? existing.rich ?? '' : '';
  $('rich-error').textContent = '';
  $('label').value = kind === 'edit' ? existing.label : '';
  dialog.onclose = () => { if (!dialog.open) reveal(); };
  dialog.querySelector('form').onsubmit = async (event) => {
    event.preventDefault();
    if (generating || videoPreparing) return;
    if (editorType === 'ai') {
      if (aiConfigured) generateChildren(existing, dialog, replaceChildren);
      return;
    }
    if (imageLoading || (editorType === 'image' && !imageDraft)) {
      selectEditorType('image');
      $('image-message').textContent = imageLoading ? 'Wait for the image to finish preparing.' : 'Choose an image first.';
      return;
    }
    const label = $('label').value.trim();
    if (!label) { $('label').focus(); return; }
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
        $('video-message').textContent = 'Enter a valid YouTube or Vimeo video URL.';
        return;
      }
      if (video?.url !== parsed.url) {
        videoPreparing = true;
        dialog.querySelector('form').inert = true;
        $('video-message').textContent = 'Loading preview…';
        try { video = await window.branch.videoPreview(parsed.url); }
        catch { $('video-message').textContent = 'Could not load this video.'; return; }
        finally { videoPreparing = false; dialog.querySelector('form').inert = false; }
      }
    }
    const applyFields = (item) => {
      item.label = label;
      item.type = editorType;
      if (imageDraft) item.image = imageDraft;
      if (video) item.video = video;
      if (editorType === 'rich' || bodyChanged) item.rich = body;
      if (editorType === 'symbol' || symbolChanged) Object.assign(item, { symbol, symbolColor });
    };
    dialog.close();
    if (!editing || label !== existing.label || editorType !== initialType || bodyChanged || symbolChanged || imageDraft !== existing.image || video !== existing.video) {
      commit(() => {
        if (editing) {
          applyFields(existing);
        } else {
          pending = null;
          connectorSource = null;
          selected = crypto.randomUUID();
          const item = node(selected, kind === 'sibling' ? existing.parent ?? existing.id : existing.id, label);
          const parent = map.nodes.find(({ id }) => id === item.parent);
          delete parent.collapsed;
          applyFields(item);
          map.nodes.push(item);
        }
      });
    }
    reveal();
  };
  dialog.showModal();
  $('label').focus();
  $('label').select();
}
$('cancel-edit').onclick = () => $('editor').close();
document.addEventListener('paste', (event) => {
  if (document.querySelector('dialog[open]') || busy || generating || doodling ||
      event.target.closest('input, textarea, [contenteditable]')) return;
  const clipboard = event.clipboardData;
  if (!clipboard) return;
  const picture = Array.from(clipboard.items).find((item) =>
    item.kind === 'file' && item.type.startsWith('image/')
  )?.getAsFile();
  const text = clipboard.getData('text/plain').trim();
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
  if (connectorSource === selected) return status('Choose a different destination node. Esc cancels.');
  const existing = (map.connectors ?? []).findIndex((pair) => sameConnector(pair, connectorSource, selected));
  if (existing >= 0) {
    commit(() => {
      map.connectors.splice(existing, 1);
      if (!map.connectors.length) delete map.connectors;
      connectorSource = null;
    });
    status('Nodes disconnected. ' + shortcutLabel('undo') + ' to undo.');
    reveal();
    return;
  }
  const source = connectorSource;
  const destination = selected;
  const dialog = $('connector-editor');
  const input = $('connector-caption');
  input.value = '';
  connectorSource = null;
  highlight();
  dialog.querySelector('form').onsubmit = (event) => {
    event.preventDefault();
    const caption = input.value.trim();
    dialog.close();
    commit(() => {
      const pair = [source, destination];
      if (caption) pair.push(caption);
      (map.connectors ??= []).push(pair);
    });
    status('Nodes connected. ' + shortcutLabel('undo') + ' to undo.');
    reveal();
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
function removeNodes(removed) {
  if (!removed.size) return;
  map.nodes = map.nodes.filter(({ id }) => !removed.has(id));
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
function act(action) {
  if (action === 'siblingBack' || action === 'siblingForward') {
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
    const item = current();
    if (!children(item.id).length && !item.collapsed) return status('This node has no children.');
    commit(() => {
      if (item.collapsed) delete item.collapsed;
      else item.collapsed = true;
    });
    reveal();
    status(item.collapsed ? 'Children collapsed.' : 'Children expanded.');
    return;
  }
  if (action === 'connect') {
    pending = null;
    connectorSource = selected;
    highlight();
    reveal();
    status('Select a destination, then press ' + shortcutLabel('confirmConnector') + '. Esc cancels.');
    return;
  }
  if (['child', 'sibling', 'edit', 'rich', 'symbol'].includes(action)) return edit(action);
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
    if (current().parent === null) return status('The central node stays in the map.');
    const removed = descendants(selected);
    commit(() => {
      selected = current().parent;
      removeNodes(removed);
      pending = null;
      connectorSource = null;
    });
    status('Branch deleted. ' + shortcutLabel('undo') + ' to undo.');
    reveal();
  }
  if (action === 'attach') {
    if (!pending) {
      if (current().parent === null) return status('Select a branch to reattach.');
      connectorSource = null;
      pending = selected;
      highlight();
      status('Select a new parent, then press ' + shortcutLabel('attach') + ' or ' + shortcutLabel('confirmReattach') + '. Esc cancels.');
      return;
    }
    if (descendants(pending).has(selected)) return status('Choose a parent outside the moving branch. Esc cancels.');
    commit(() => {
      const item = map.nodes.find(({ id }) => id === pending);
      item.parent = selected;
      delete current().collapsed;
      item.dx = item.dy = 0;
      selected = pending;
      pending = null;
      connectorSource = null;
    });
    status('Branch reattached.');
    reveal();
  }
}
function navigate(key, move) {
  const directions = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
  const [dx, dy] = directions[key];
  if (move) {
    commit(() => {
      current().dx = Math.max(-10000, Math.min(10000, current().dx + dx * 20));
      current().dy = Math.max(-10000, Math.min(10000, current().dy + dy * 20));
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
function parse(content) {
  const data = JSON.parse(content);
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
    (item.video === undefined || validVideo(item.video)) &&
    (nodeType(item) !== 'video' || item.video !== undefined) &&
    (item.image === undefined || validImage(item.image)) &&
    (nodeType(item) !== 'image' || item.image !== undefined) &&
    (item.type === undefined || nodeTypes.includes(item.type)) &&
    (nodeType(item) !== 'symbol' || item.symbol !== undefined) &&
    (item.symbol === undefined || (typeof item.symbol === 'string' && Object.hasOwn(symbols, item.symbol))) &&
    (item.symbolColor === undefined || (item.symbol !== undefined && typeof item.symbolColor === 'string' && Object.hasOwn(symbolColors, item.symbolColor))) &&
    (item.rich === undefined || (typeof item.rich === 'string' && item.rich.length <= richLimit));
  if (data?.version !== 1 || !layouts.includes(data.layout) || !Array.isArray(data.nodes) ||
      !data.nodes.length || data.nodes.length > 500 || !data.nodes.every(validNode) || data.nodes[0].parent !== null) {
    throw new Error('This file is not a supported Branch map.');
  }
  const nodes = data.nodes.map(({ id, parent, label, dx, dy, tag, font, fontSize, rich, collapsed, symbol, symbolColor, type, aiTopic, aiMode, image, video, sources }) => ({
    id, parent, label, dx, dy, tag, font, fontSize, type, aiTopic, aiMode, image, video, sources, symbol, symbolColor, collapsed: collapsed || undefined, rich: rich === undefined ? undefined : sanitizeRich(rich)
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
function replace(next, nextFile) {
  documentVersion++;
  clearTimeout(autosaveTimer);
  toggleDoodle(false);
  map = next;
  file = nextFile;
  clean = JSON.stringify(map);
  selected = map.nodes[0].id;
  pending = null;
  connectorSource = null;
  undo = [];
  redo = [];
  $('search').value = '';
  render();
  fit();
  reveal();
}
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
async function fileAction(action) {
  if (busy) return;
  busy = true;
  await autosaveInFlight;
  try {
    if (action === 'new' && discardOkay()) {
      replace({ layout: 'balanced', nodes: [node('root', null, 'Untitled map')] }, null);
      edit('edit');
      status('New map.');
    }
    if (action === 'open' && discardOkay()) {
      const opened = await window.branch.open();
      if (opened) {
        replace(parse(opened.content), opened.file);
        status('Map opened.');
        await window.branch.rememberOpened(opened.file);
      }
    }
    if (action === 'save' || action === 'save-as') {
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
    status(error.message);
  } finally {
    busy = false;
    if (dirty()) scheduleAutosave();
  }
}
for (const action of ['new', 'open', 'save', 'save-as', 'pdf']) $(action).onclick = () => fileAction(action);
document.querySelectorAll('[data-action]').forEach((button) => {
  button.onclick = () => act(button.dataset.action);
});
$('diagram').onclick = (event) => {
  if (doodling) return;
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
  if (button) select(button.dataset.node);
};
$('diagram').ondblclick = (event) => {
  if (doodling) return;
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
viewport.addEventListener('wheel', cancelFocusAnimation, { passive: true });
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
  if (dirty()) {
    event.preventDefault();
    event.returnValue = false;
  }
});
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
  if ($('about').open || zoomDialog.open || $('settings').open || $('editor').open || $('connector-editor').open || event.isComposing) return;
  const is = (action) => matchesShortcut(event, action);
  const globalActions = {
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
    ? Object.keys(globalActions).find(is) : undefined;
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
    status(wasConnecting ? 'Connector canceled.' : 'Reattach canceled.');
    return;
  }
  if (event.target.matches('input, select, textarea, [contenteditable]')) return;
  if (event.target.matches('button:not(.node)') &&
      ['Enter', ' '].includes(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) return;
  if (is('zoomTo')) {
    event.preventDefault();
    if (!event.repeat) openZoomEntry();
    return;
  }
  if (pending && is('confirmReattach') && !event.target.matches('button:not(.node)')) {
    event.preventDefault();
    if (!event.repeat) act('attach');
    return;
  }
  if (connectorSource && is('confirmConnector')) {
    event.preventDefault();
    if (!event.repeat) finishConnector();
    return;
  }
  const action = ['child', 'sibling', 'rich', 'edit', 'delete', 'splice', 'attach', 'connect', 'collapse', 'symbol', 'doodle', 'level1', 'level2', 'level3', 'focus', 'siblingBack', 'siblingForward'].find(is);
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
    }
  } catch {
    status('Last map could not be reopened.');
  } finally {
    busy = false;
  }
}
restoreLastMap();
