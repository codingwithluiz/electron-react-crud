const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  if (app.isPackaged) {
    win.loadFile(path.join(app.getAppPath(), "dist", "index.html"));
  } else {
    win.loadURL("http://localhost:5173");
  }
}

app.whenReady().then(() => {
  const UserRepository = require("./repositories/UserRepository");

  ipcMain.handle("users:getAll", () => {
    return UserRepository.findAll();
  });

  ipcMain.handle("users:create", (_, user) => {
    return UserRepository.create(user);
  });

  ipcMain.handle("users:update", (_, id, data) => {
    return UserRepository.update(id, data);
  });

  ipcMain.handle("users:delete", (_, id) => {
    UserRepository.delete(id);
    return true;
  });

  createWindow();
});
