// Lab Exercise 1: File Manager Application
const fs = require("fs");

const command = process.argv[2];
const file = process.argv[3];
const data = process.argv[4];

switch (command) {
  case "read":
    fs.readFile(file, "utf8", (err, data) => {
      if (err) return console.error(err.message);
      console.log(data);
    });
    break;

  case "write":
    fs.writeFile(file, data, (err) => {
      if (err) return console.error(err.message);
      console.log("File written successfully");
    });
    break;

  case "copy":
    fs.copyFile(file, data, (err) => {
      if (err) return console.error(err.message);
      console.log("File copied successfully");
    });
    break;

  case "delete":
    fs.unlink(file, (err) => {
      if (err) return console.error(err.message);
      console.log("File deleted successfully");
    });
    break;

  case "list":
    fs.readdir(file, (err, files) => {
      if (err) return console.error(err.message);
      console.log(files);
    });
    break;

  default:
    console.log("Invalid command");
}
