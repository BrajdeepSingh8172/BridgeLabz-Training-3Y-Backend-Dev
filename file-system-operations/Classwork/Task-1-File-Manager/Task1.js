// Task 1: File Manager CLI Tool
const fs = require("fs");

const cmd = process.argv[2];
const file = process.argv[3];
const data = process.argv[4];

switch (cmd) {
  case "read":
    fs.readFile(file, "utf8", (e, d) => console.log(d));
    break;
  case "write":
    fs.writeFile(file, data, () => console.log("Written"));
    break;
  case "append":
    fs.appendFile(file, data + "\n", () => console.log("Appended"));
    break;
  case "copy":
    fs.copyFile(file, data, () => console.log("Copied"));
    break;
  case "delete":
    fs.unlink(file, () => console.log("Deleted"));
    break;
  case "list":
    fs.readdir(file, (e, f) => console.log(f));
    break;
  default:
    console.log("Invalid command");
}
