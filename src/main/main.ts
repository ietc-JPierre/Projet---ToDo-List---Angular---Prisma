import { app, BrowserWindow, ipcMain } from 'electron';
import * as path from 'path';
import { PrismaClient } from '../generated/prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import Database from 'better-sqlite3';

const dbPath = path.join(process.cwd(), 'dev.db');
const sqlite = new Database(dbPath);
const adapter = new PrismaBetterSqlite3({ url: 'file:' + dbPath });
const prisma = new PrismaClient({adapter});
   

declare const MAIN_WINDOW_VITE_DEV_SERVER_URL: string;
declare const MAIN_WINDOW_VITE_NAME: string;

let todos = [{ id: 1, title: 'Apprendre Angular', completed: false }];

ipcMain.handle('get-todos', async () => {
  console.log("Base de données utilisée ici :", dbPath);

  return await prisma.todo.findMany();
});

ipcMain.handle('add-todo', async (event, title) => {
  const newTodo = await prisma.todo.create({
    data: { title, completed: false }
  });
  return newTodo;
});

ipcMain.handle('delete-todo', async (event, id) => {
  todos = todos.filter(todo => todo.id !== id);
  return await prisma.todo.delete({
    where: { id }
  });
});

ipcMain.handle('toggle-todo', async (event, id) => {
  const todo = await prisma.todo.findUnique({
    where: { id }
  });
  if (todo) {
    const updatedTodo = await prisma.todo.update({
      where: { id },
      data: { completed: !todo.completed }
    });
    return updatedTodo;
  }
  return null;
});

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });
  if (MAIN_WINDOW_VITE_DEV_SERVER_URL) {
    console.log('Tentative de chargement de Angular sur :', MAIN_WINDOW_VITE_DEV_SERVER_URL);
    win.loadURL(MAIN_WINDOW_VITE_DEV_SERVER_URL);
    win.webContents.openDevTools();
  } else {

  win.loadFile(path.join(__dirname, `../renderer/${MAIN_WINDOW_VITE_NAME}/index.html`));
}
}

app.whenReady().then(createWindow);