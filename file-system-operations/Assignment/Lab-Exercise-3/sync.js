// Lab Exercise 3: File Synchronization Tool
const fs = require("fs");
const path = require("path");

function syncFolders(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest);

  fs.readdirSync(src).forEach(file => {
    const srcPath = path.join(src, file);
    const destPath = path.join(dest, file);

    if (!fs.existsSync(destPath)) {
      fs.copyFileSync(srcPath, destPath);
      console.log("Copied:", file);
    }
  });
}

syncFolders("source", "backup");
