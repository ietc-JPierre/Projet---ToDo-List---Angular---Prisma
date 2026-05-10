let electron = require("electron");
//#region src/preload/preload.ts
console.log("le script de preload est en cours d'exécution");
electron.contextBridge.exposeInMainWorld("api", {
	getTodos: () => electron.ipcRenderer.invoke("get-todos"),
	addTodo: (title) => electron.ipcRenderer.invoke("add-todo", title),
	deleteTodo: (id) => electron.ipcRenderer.invoke("delete-todo", id),
	toggleTodo: (id) => electron.ipcRenderer.invoke("toggle-todo", id)
});
//#endregion
