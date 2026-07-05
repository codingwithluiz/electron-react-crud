const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  getUsers: () => ipcRenderer.invoke("users:getAll"),
  createUser: (user) => ipcRenderer.invoke("users:create", user),
  updateUser: (id, data) => ipcRenderer.invoke("users:update", id, data),
  deleteUser: (id) => ipcRenderer.invoke("users:delete", id),
});
