const { contextBridge, ipcRenderer, webUtils } = require('electron');

contextBridge.exposeInMainWorld('api', {
  openMainWindow: () => ipcRenderer.send('open-main-window'),
  loadData: () => ipcRenderer.invoke('load-data'),
  saveData: (data) => ipcRenderer.invoke('save-data', data),
  getAutostart: () => ipcRenderer.invoke('get-autostart'),
  setAutostart: (enabled) => ipcRenderer.invoke('set-autostart', enabled),
  loadHolidays: (codes) => ipcRenderer.invoke('load-holidays', codes),
  sendSummary: (summary) => ipcRenderer.send('summary', summary),
  getSummary: () => ipcRenderer.invoke('get-summary'),
  onSummary: (callback) => ipcRenderer.on('summary', (event, summary) => callback(summary)),
  pickFiles: () => ipcRenderer.invoke('pick-files'),
  importDropped: (files) => ipcRenderer.invoke('import-files', Array.from(files).map((file) => webUtils.getPathForFile(file))),
  openFile: (file) => ipcRenderer.invoke('open-file', file),
  deleteFile: (file) => ipcRenderer.invoke('delete-file', file),
  openLink: (url) => ipcRenderer.invoke('open-link', url),
  backupInfo: () => ipcRenderer.invoke('backup-info'),
  backupNow: () => ipcRenderer.invoke('backup-now'),
  backupSnapshot: (label) => ipcRenderer.invoke('backup-snapshot', label),
  chooseBackupFolder: () => ipcRenderer.invoke('choose-backup-folder'),
  openBackupFolder: () => ipcRenderer.invoke('open-backup-folder'),
  notify: (title, body) => ipcRenderer.invoke('notify', { title, body }),
});