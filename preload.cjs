const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('branch', {
  fetchImage: (url) => ipcRenderer.invoke('fetch-image', url),
  openSource: (url) => ipcRenderer.invoke('open-source', url),
  videoPreview: (url) => ipcRenderer.invoke('video-preview', url),
  playVideo: (url) => ipcRenderer.invoke('play-video', url),
  hasAIKey: () => ipcRenderer.invoke('has-ai-key'),
  saveAIKey: (key) => ipcRenderer.invoke('save-ai-key', key),
  generateTree: (topic, available, context, mode) => ipcRenderer.invoke('generate-tree', topic, available, context, mode),
  loadGeneral: () => ipcRenderer.invoke('load-general-preferences'),
  saveGeneral: (preferences) => ipcRenderer.invoke('save-general-preferences', preferences),
  loadAppearance: () => ipcRenderer.invoke('load-appearance-preferences'),
  saveAppearance: (preferences) => ipcRenderer.invoke('save-appearance-preferences', preferences),
  loadKeyboard: () => ipcRenderer.invoke('load-keyboard-preferences'),
  saveKeyboard: (preferences) => ipcRenderer.invoke('save-keyboard-preferences', preferences),
  restore: () => ipcRenderer.invoke('restore-map'),
  rememberOpened: (file) => ipcRenderer.invoke('remember-opened-map', file),
  open: () => ipcRenderer.invoke('open-map'),
  save: (content, file, saveAs) => ipcRenderer.invoke('save-map', content, file, saveAs),
  pdf: (title) => ipcRenderer.invoke('export-pdf', title)
});
