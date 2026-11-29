const { app, BrowserWindow, dialog, ipcMain, safeStorage, shell, clipboard } = require('electron');
const fs = require('node:fs/promises');
const path = require('node:path');

function createWindow() {
  const window = new BrowserWindow({
    width: 1280, height: 850, minWidth: 760, minHeight: 520,
    backgroundColor: '#f9f8f4', title: 'Branch3',
    webPreferences: { preload: path.join(__dirname, 'preload.cjs'), sandbox: true }
  });
  window.webContents.on('will-prevent-unload', (event) => {
    const choice = dialog.showMessageBoxSync(window, {
      type: 'warning', message: 'Close this map and discard unsaved changes?',
      buttons: ['Keep editing', 'Discard changes'], defaultId: 0, cancelId: 0
    });
    if (choice === 1) event.preventDefault();
  });
  window.loadFile(path.join(__dirname, 'index.html'));
}
const { parseVideo } = require('./video');
ipcMain.handle('video-preview', async (_event, value) => {
  const video = parseVideo(value);
  if (!video) throw new Error('Enter a supported YouTube or Vimeo URL.');
  try {
    let thumbnail;
    if (video.provider === 'youtube') thumbnail = 'https://i.ytimg.com/vi/' + video.id + '/mqdefault.jpg';
    else {
      const response = await fetch('https://vimeo.com/api/oembed.json?url=' + encodeURIComponent(video.url), { signal: AbortSignal.timeout(10000) });
      if (!response.ok) return video;
      thumbnail = (await response.json()).thumbnail_url;
      if (new URL(thumbnail).hostname !== 'i.vimeocdn.com') return video;
    }
    const response = await fetch(thumbnail, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) return video;
    const data = Buffer.from(await response.arrayBuffer());
    if (data.length <= 150000) video.thumbnail = 'data:image/jpeg;base64,' + data.toString('base64');
  } catch {}
  return video;
});
ipcMain.handle('play-video', ({ sender }, value) => {
  const video = parseVideo(value);
  if (!video) throw new Error('Invalid video URL.');
  const player = new BrowserWindow({
    parent: BrowserWindow.fromWebContents(sender), width: 960, height: 620,
    title: 'Branch3 · Video', backgroundColor: '#111111',
    webPreferences: { sandbox: true, contextIsolation: true, nodeIntegration: false }
  });
  player.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  const embed = video.provider === 'youtube'
    ? 'https://www.youtube-nocookie.com/embed/' + video.id + '?autoplay=1'
    : 'https://player.vimeo.com/video/' + video.id + '?autoplay=1';
  player.webContents.on('will-navigate', (event, target) => {
    if (target !== embed) event.preventDefault();
  });
  player.loadURL(embed, { httpReferrer: 'https://branch3.app/' });
});

ipcMain.handle('fetch-image', (_event,value,sources,label) => require('./remote-image.cjs').fetchImage(value,sources,{label:typeof label==='string'?label.slice(0,200):''}));
ipcMain.handle('open-source', async (_event, value) => {
  const url = new URL(value);
  if (!['https:', 'http:'].includes(url.protocol)) throw new Error('Invalid source URL.');
  await shell.openExternal(url.href);
});
ipcMain.handle('copy-subtree', (_event, text) => {
  if (typeof text !== 'string' || text.length > 40000000) throw new Error('The subtree is too large to copy.');
  clipboard.writeText(text);
});
const importExtensions = ['pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 'branch'];
const legacyImportsDirectory = () => path.join(app.getPath('userData'), 'imports');
function importsDirectory(mapFile) {
  if (!mapFile) return legacyImportsDirectory();
  if (typeof mapFile !== 'string' || !path.isAbsolute(mapFile)) throw new Error('Invalid map location.');
  return path.join(path.dirname(mapFile), 'imports');
}
function validImportFile(file) {
  return typeof file === 'string' && /^[a-f0-9-]+\.(pdf|docx?|xlsx?|pptx?|branch)$/.test(file);
}
async function copyImportedFile(source, destination) {
  if (source === destination) { await fs.access(source); return; }
  await fs.mkdir(path.dirname(destination), {recursive:true});
  try {
    await fs.copyFile(source, destination, require('node:fs').constants.COPYFILE_EXCL);
  } catch (error) {
    if (error.code !== 'EEXIST') throw error;
    const hash = async file => {
      const digest = require('node:crypto').createHash('sha256');
      for await (const chunk of require('node:fs').createReadStream(file)) digest.update(chunk);
      return digest.digest('hex');
    };
    if ((await hash(source)) !== (await hash(destination))) throw new Error('A different imported file already exists at the destination.');
  }
}
async function resolveImportedFile(file, mapFile) {
  if (!validImportFile(file)) throw new Error('Invalid imported document.');
  const destination = path.join(importsDirectory(mapFile),file);
  try { await fs.access(destination); return destination; }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  const legacy = path.join(legacyImportsDirectory(),file);
  await copyImportedFile(legacy,destination);
  return destination;
}
function documentImports(document) {
  return [
    ...(document.lookupReferences ?? []),
    ...(document.nodes ?? []).flatMap(node => [node.fileImport, node.lookup].filter(Boolean))
  ];
}
async function transferImports(references, sourceMap, destinationMap, visited = new Set()) {
  if (!Array.isArray(references)) throw new Error('Invalid imported documents.');
  const target = importsDirectory(destinationMap);
  for (const reference of references) {
    if (!reference || !validImportFile(reference.file)) throw new Error('Invalid imported document.');
    const source = await resolveImportedFile(reference.file,sourceMap);
    const destinationFile=path.join(target,reference.file);
    await copyImportedFile(source,destinationFile);
    if(path.extname(source)==='.branch' && source!==destinationFile && !visited.has(source)) {
      visited.add(source);
      const document=JSON.parse(await fs.readFile(source,'utf8'));
      await transferImports(documentImports(document),source,destinationFile,visited);
    }
    if (reference.analysis && /^analysis-[a-zA-Z0-9]+$/.test(reference.analysis)) {
      let sourceDirectory = path.join(importsDirectory(sourceMap),reference.analysis);
      try { await fs.access(sourceDirectory); }
      catch (error) {
        if (error.code !== 'ENOENT') throw error;
        sourceDirectory = path.join(legacyImportsDirectory(),reference.analysis);
        try { await fs.access(sourceDirectory); }
        catch (legacyError) { if (legacyError.code === 'ENOENT') continue; throw legacyError; }
      }
      const destination = path.join(target,reference.analysis);
      if (sourceDirectory !== destination) {
        try {
          await fs.access(destination);
        } catch (error) {
          if (error.code !== 'ENOENT') throw error;
          try { await fs.cp(sourceDirectory,destination,{recursive:true,errorOnExist:true,force:false}); }
          catch (copyError) { if (copyError.code !== 'ENOENT') throw copyError; }
        }
      }
    }
  }
}
ipcMain.handle('transfer-imports', async (_event,references,sourceMap,destinationMap) =>
  transferImports(references,sourceMap,destinationMap));
ipcMain.handle('import-file', async ({ sender }, source, mapFile, branchOnly = false) => {
  if (!source) {
    const result = await dialog.showOpenDialog(BrowserWindow.fromWebContents(sender), {
      properties: ['openFile'], filters: [branchOnly
        ? { name: 'Branch maps', extensions: ['branch'] }
        : { name: 'Documents', extensions: importExtensions }]
    });
    if (result.canceled) return null;
    source = result.filePaths[0];
  }
  if (branchOnly && (typeof source !== 'string' || path.extname(source).toLowerCase() !== '.branch')) {
    throw new Error('Choose a .branch file.');
  }
  if (typeof source !== 'string' || !importExtensions.includes(path.extname(source).slice(1).toLowerCase()) ||
      !(await fs.stat(source)).isFile()) throw new Error('Choose a Branch, PDF, Word, Excel, or PowerPoint file.');
  let branchDocument;
  if(path.extname(source).toLowerCase()==='.branch') {
    if((await fs.stat(source)).size>40000000) throw new Error('Choose a map file under 40 MB.');
    branchDocument=JSON.parse(await fs.readFile(source,'utf8'));
    if(branchDocument.version!==1||!Array.isArray(branchDocument.nodes)||typeof branchDocument.nodes[0]?.label!=='string') {
      throw new Error('Choose a valid Branch map.');
    }
  }
  const name = path.basename(source);
  const file = require('node:crypto').randomUUID() + path.extname(source).toLowerCase();
  await fs.mkdir(importsDirectory(mapFile), { recursive: true });
  await fs.copyFile(source, path.join(importsDirectory(mapFile), file), require('node:fs').constants.COPYFILE_EXCL);
  if(branchDocument) {
    await transferImports(documentImports(branchDocument),
      source,path.join(importsDirectory(mapFile),file));
  }
  return { name, file, ...(branchDocument?{rootLabel:branchDocument.nodes[0].label}:{}) };
});
ipcMain.handle('read-imported-map', async ({sender},file,mapFile, readOnly = false) => {
  if(typeof file!=='string'||!file.endsWith('.branch'))throw new Error('Choose a Branch map.');
  const opened=await readMap(await resolveImportedFile(file,mapFile));
  if (readOnly) return opened;
  openedFiles.set(sender,opened.file);
  const paths=navigationFiles.get(sender)??new Set();
  if(mapFile)paths.add(mapFile);
  paths.add(opened.file);
  navigationFiles.set(sender,paths);
  return opened;
});
ipcMain.handle('extract-import', async ({sender}, file, budget, mapFile) => {
  if (typeof file !== 'string' || path.basename(file)!==file ||
      !importExtensions.includes(path.extname(file).slice(1))) throw new Error('Invalid imported document.');
  const key=await readAIKey();
  if (!key) throw new Error('Set the AI key from the Settings panel first.');
  return require('./extract.cjs').extractDocument({
    key, file:await resolveImportedFile(file,mapFile), name:file, directory:importsDirectory(mapFile), budget,
    progress: message => { if (!sender.isDestroyed()) sender.send('extract-progress',message); }
  });
});
ipcMain.handle('open-import', async (_event, file, mapFile) => {
  if (typeof file !== 'string' || path.basename(file) !== file ||
      !importExtensions.includes(path.extname(file).slice(1))) throw new Error('Invalid imported file.');
  const message = await shell.openPath(await resolveImportedFile(file,mapFile));
  if (message) throw new Error(message);
});
const openedFiles = new WeakMap();
const navigationFiles = new WeakMap();
ipcMain.handle('activate-navigation', async ({sender},file) => {
  if (file && navigationFiles.get(sender)?.has(file)) await rememberMap(file,true);
});
const recentFile = () => path.join(app.getPath('userData'), 'last-map.json');

async function readMap(file) {
  const info = await fs.stat(file);
  if (!info.isFile() || info.size > 40_000_000) throw new Error('Choose a map file under 40 MB.');
  return { file, content: await fs.readFile(file, 'utf8') };
}

async function writeAtomically(file, content) {
  const temporary = file + '.' + require('node:crypto').randomUUID() + '.tmp';
  try {
    await fs.writeFile(temporary, content, { flag: 'wx' });
    await fs.rename(temporary, file);
  } finally {
    await fs.rm(temporary, { force: true });
  }
}

const recentMapsLimit = 100;
const recentMapsFile = () => path.join(app.getPath('userData'), 'recent-maps.json');
let rememberQueue = Promise.resolve();

async function readRecentMaps() {
  let entries;
  try {
    entries = JSON.parse(await fs.readFile(recentMapsFile(), 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    try { entries = [JSON.parse(await fs.readFile(recentFile(), 'utf8'))]; }
    catch { entries = []; }
  }
  if (!Array.isArray(entries)) return [];
  return [...new Set(entries.filter(file =>
    typeof file === 'string' && path.isAbsolute(file) && path.extname(file).toLowerCase() === '.branch'
  ))].slice(0, recentMapsLimit);
}

function rememberMap(file, opened = false) {
  rememberQueue = rememberQueue.catch(() => {}).then(async () => {
    try {
      await fs.mkdir(app.getPath('userData'), { recursive: true });
      const entries = await readRecentMaps();
      await writeAtomically(recentFile(), JSON.stringify(file));
      if (path.extname(file).toLowerCase() === '.branch' && (opened || !entries.includes(file))) {
        const updated = [file, ...entries.filter(entry => entry !== file)].slice(0, recentMapsLimit);
        await writeAtomically(recentMapsFile(), JSON.stringify(updated, null, 2));
      }
    } catch (error) {
      console.warn('Could not remember the map:', error.message);
    }
  });
  return rememberQueue;
}

ipcMain.handle('recent-maps', async () => {
  await rememberQueue;
  return readRecentMaps();
});
ipcMain.handle('open-recent-map', async ({ sender }, file) => {
  await rememberQueue;
  if (!(await readRecentMaps()).includes(file)) throw new Error('This file is no longer in Recents.');
  const opened = await readMap(file);
  openedFiles.set(sender, file);
  return opened;
});

function registerPreferences(name) {
  const file = () => path.join(app.getPath('userData'), name + '-preferences.json');
  ipcMain.handle('load-' + name + '-preferences', async () => {
    try {
      return JSON.parse(await fs.readFile(file(), 'utf8'));
    } catch (error) {
      if (error.code === 'ENOENT') return {};
      throw error;
    }
  });
  ipcMain.handle('save-' + name + '-preferences', async (_event, preferences) => {
    const content = JSON.stringify(preferences, null, 2);
    if (!content || content.length > 4096) throw new Error('Invalid ' + name + ' preferences.');
    await fs.mkdir(app.getPath('userData'), { recursive: true });
    await writeAtomically(file(), content);
  });
}
registerPreferences('keyboard');
registerPreferences('appearance');
registerPreferences('general');

const { generateTree } = require('./ai.cjs');
const aiKeyFile = () => path.join(app.getPath('userData'), 'ai-key');
async function readAIKey() {
  try {
    if (!safeStorage.isEncryptionAvailable() || safeStorage.getSelectedStorageBackend?.() === 'basic_text') return '';
    return safeStorage.decryptString(await fs.readFile(aiKeyFile()));
  } catch (error) {
    if (error.code === 'ENOENT') return '';
    throw error;
  }
}
ipcMain.handle('has-ai-key', async () => Boolean(await readAIKey()));
ipcMain.handle('save-ai-key', async (_event, key) => {
  if (typeof key !== 'string' || key.length > 512) throw new Error('Invalid API key.');
  if (!key) {
    await fs.rm(aiKeyFile(), { force: true });
    return false;
  }
  if (!safeStorage.isEncryptionAvailable() || safeStorage.getSelectedStorageBackend?.() === 'basic_text') throw new Error('Secure credential storage is unavailable.');
  await fs.mkdir(app.getPath('userData'), { recursive: true });
  await writeAtomically(aiKeyFile(), safeStorage.encryptString(key));
  return true;
});
ipcMain.handle('ai-query', async ({sender},snapshot,description,query,learn,history) => {
  const key=await readAIKey();
  if(!key) throw new Error('Set the AI key from the Settings panel first.');
  return require('./query.cjs').queryDocument(key,snapshot,description,query,learn===true,progress=>{
    if(!sender.isDestroyed()) sender.send('query-progress',progress);
  },history);
});
ipcMain.handle('generate-tree', async (_event, topic, available, context, mode, depth) => {
  const key = await readAIKey();
  if (!key) throw new Error('Set the AI key from the Settings panel first.');
  return generateTree(key, topic, available, context, mode, depth);
});

ipcMain.handle('restore-map', async ({ sender }) => {
  let file;
  try {
    file = JSON.parse(await fs.readFile(recentFile(), 'utf8'));
  } catch {
    return null;
  }
  if (typeof file !== 'string' || !path.isAbsolute(file)) return null;
  const opened = await readMap(file);
  openedFiles.set(sender, file);
  return opened;
});

ipcMain.handle('remember-opened-map', async ({ sender }, file) => {
  if (openedFiles.get(sender) !== file) return;
  openedFiles.delete(sender);
  await rememberMap(file, true);
});

ipcMain.handle('open-map', async ({ sender }) => {
  const result = await dialog.showOpenDialog(BrowserWindow.fromWebContents(sender), {
    properties: ['openFile'], filters: [{ name: 'Branch maps', extensions: ['branch', 'json'] }]
  });
  if (result.canceled) return null;
  const file = result.filePaths[0];
  const opened = await readMap(file);
  openedFiles.set(sender, file);
  return opened;
});
ipcMain.handle('save-map', async ({ sender }, content, currentFile, saveAs) => {
  let file = currentFile;
  if (!file || saveAs) {
    const result = await dialog.showSaveDialog(BrowserWindow.fromWebContents(sender), {
      defaultPath: currentFile || 'Untitled.branch', filters: [{ name: 'Branch maps', extensions: ['branch'] }]
    });
    if (result.canceled) return null;
    file = result.filePath;
  }
  const document = JSON.parse(content);
  await transferImports(documentImports(document),currentFile,file);
  await writeAtomically(file, content);
  await rememberMap(file);
  return file;
});
ipcMain.handle('export-pdf', async ({ sender }, title) => {
  const result = await dialog.showSaveDialog(BrowserWindow.fromWebContents(sender), {
    defaultPath: (title.replace(/[^\p{L}\p{N} _-]/gu, '').slice(0, 80) || 'Mind map') + '.pdf',
    filters: [{ name: 'PDF', extensions: ['pdf'] }]
  });
  if (result.canceled) return null;
  const pdf = await sender.printToPDF({ printBackground: true, landscape: true, preferCSSPageSize: true });
  await fs.writeFile(result.filePath, pdf);
  return result.filePath;
});
app.whenReady().then(createWindow);
app.on('activate', () => { if (!BrowserWindow.getAllWindows().length) createWindow(); });
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
