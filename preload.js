const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  addTodo: (text) => ipcRenderer.invoke('add-todo', text),
  getTodos: () => ipcRenderer.invoke('get-todos'),
  deleteTodo: (index) => ipcRenderer.invoke('delete-todo', index)
});