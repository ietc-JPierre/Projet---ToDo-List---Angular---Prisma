const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

let todos = [];

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, 'renderer', 'TodoList.html'));
}

//  logique du jeu (todos ici)
ipcMain.handle('add-todo', (event, text) => {
  todos.push(text);
  return todos;
});

ipcMain.handle('get-todos', () => {
  return todos;
});

ipcMain.handle('delete-todo', (event, index) => {
  todos.splice(index, 1);
  return todos;
});

//  démarrage
app.whenReady().then(createWindow);

//  (optionnel mais pro)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});