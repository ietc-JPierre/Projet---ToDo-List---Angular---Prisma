import { contextBridge, ipcRenderer } from 'electron';
console.log("le script de preload est en cours d'exécution");

contextBridge.exposeInMainWorld('api', {
  getTodos: () => ipcRenderer.invoke('get-todos'),
  addTodo: (title: string) => ipcRenderer.invoke('add-todo', title),
  deleteTodo: (id: number) => ipcRenderer.invoke('delete-todo', id),
  toggleTodo: (id: number) => ipcRenderer.invoke('toggle-todo', id)
});
