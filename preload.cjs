const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('branch', {
  activateNavigation: (file) => ipcRenderer.invoke('activate-navigation',file),
  readImportedMap: (file,mapFile,readOnly) => ipcRenderer.invoke('read-imported-map',file,mapFile,readOnly),
  extractImport: (file, budget, mapFile) => ipcRenderer.invoke('extract-import', file, budget, mapFile),
  onExtractionProgress: (callback) => {
    const listener = (_event, message) => callback(message);
    ipcRenderer.on('extract-progress', listener);
    return () => ipcRenderer.removeListener('extract-progress', listener);
  },
  transferImports: (references,sourceMap,destinationMap) => ipcRenderer.invoke('transfer-imports',references,sourceMap,destinationMap),
  filePath: (file) => webUtils.getPathForFile(file),
  importFile: (path, mapFile, branchOnly) => ipcRenderer.invoke('import-file', path, mapFile, branchOnly),
  openImport: (file, mapFile) => ipcRenderer.invoke('open-import', file, mapFile),
  fetchImage: (url,sources,label) => ipcRenderer.invoke('fetch-image', url,sources,label),
  copySubtree: (text) => ipcRenderer.invoke('copy-subtree', text),
  openSource: (url) => ipcRenderer.invoke('open-source', url),
  videoPreview: (url) => ipcRenderer.invoke('video-preview', url),
  playVideo: (url) => ipcRenderer.invoke('play-video', url),
  onQueryProgress: (callback) => {
    const listener=(_event,progress)=>callback(progress);
    ipcRenderer.on('query-progress',listener);
    return ()=>ipcRenderer.removeListener('query-progress',listener);
  },
  aiQuery: (snapshot,description,query,learn,history) => ipcRenderer.invoke('ai-query',snapshot,description,query,learn,history),
  hasAIKey: () => ipcRenderer.invoke('has-ai-key'),
  saveAIKey: (key) => ipcRenderer.invoke('save-ai-key', key),
  generateTree: (topic, available, context, mode, depth) => ipcRenderer.invoke('generate-tree', topic, available, context, mode, depth),
  loadGeneral: () => ipcRenderer.invoke('load-general-preferences'),
  saveGeneral: (preferences) => ipcRenderer.invoke('save-general-preferences', preferences),
  loadAppearance: () => ipcRenderer.invoke('load-appearance-preferences'),
  saveAppearance: (preferences) => ipcRenderer.invoke('save-appearance-preferences', preferences),
  loadKeyboard: () => ipcRenderer.invoke('load-keyboard-preferences'),
  saveKeyboard: (preferences) => ipcRenderer.invoke('save-keyboard-preferences', preferences),
  recents: () => ipcRenderer.invoke('recent-maps'),
  openRecent: (file) => ipcRenderer.invoke('open-recent-map', file),
  restore: () => ipcRenderer.invoke('restore-map'),
  rememberOpened: (file) => ipcRenderer.invoke('remember-opened-map', file),
  open: () => ipcRenderer.invoke('open-map'),
  save: (content, file, saveAs) => ipcRenderer.invoke('save-map', content, file, saveAs),
  pdf: (title) => ipcRenderer.invoke('export-pdf', title)
});
