// Task 3: Directory Backup & Cleanup Utility
const fs = require("fs").promises;
const path = require("path");

async function run() {
  try {
    await fs.mkdir("backup", { recursive: true });
    const files = await fs.readdir("uploads");

    for (const f of files) {
      const stat = await fs.stat(path.join("uploads", f));
      await fs.copyFile(path.join("uploads", f), path.join("backup", Date.now() + "_" + f));
    }
  } catch (e) {
    console.error(e.message);
  }
}

run();
