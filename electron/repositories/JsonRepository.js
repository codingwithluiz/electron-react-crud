const fs = require("fs");
const path = require("path");
const { app } = require("electron");

class JsonRepository {
  constructor(collectionName) {
    this.collectionName = collectionName;
    this.resolvePaths();
  }

  resolvePaths() {
    const userDataDir = app && typeof app.getPath === "function" ? app.getPath("userData") : null;

    const packagedBaseDir = userDataDir ? path.join(userDataDir, "data") : path.join(process.cwd(), "data");

    const devBaseDir = path.join(__dirname, "..", "..", "data");

    const baseDir = app && app.isPackaged ? packagedBaseDir : devBaseDir;

    this.baseDir = baseDir;
    this.filePath = path.join(baseDir, `${this.collectionName}.json`);

    // Force external storage if the resolved path still points into the ASAR bundle.
    if (this.filePath.includes("app.asar")) {
      this.baseDir = packagedBaseDir;
      this.filePath = path.join(this.baseDir, `${this.collectionName}.json`);
    }

    fs.mkdirSync(this.baseDir, { recursive: true });

    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, "[]", "utf8");
    }
  }

  read() {
    return JSON.parse(fs.readFileSync(this.filePath, "utf8"));
  }

  write(data) {
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 4), "utf8");
  }

  findAll() {
    return this.read();
  }

  findById(id) {
    return this.read().find((item) => item.id === id);
  }

  create(data) {
    const items = this.read();

    const newItem = {
      id: Date.now(),
      ...data,
    };

    items.push(newItem);
    this.write(items);
    return newItem;
  }

  update(id, data) {
    const items = this.read();

    const index = items.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error("Record not found");
    }

    items[index] = {
      ...items[index],
      ...data,
    };

    this.write(items);

    return items[index];
  }

  delete(id) {
    const items = this.read();
    const filtered = items.filter((item) => item.id !== id);

    this.write(filtered);
  }
}

module.exports = JsonRepository;
