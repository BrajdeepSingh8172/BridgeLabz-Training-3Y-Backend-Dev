// Task 2: Large Log File Analyzer
const fs = require("fs");
const readline = require("readline");

let lines = 0;

const rl = readline.createInterface({
  input: fs.createReadStream("server.log")
});

rl.on("line", () => lines++);
rl.on("close", () => console.log("Total lines:", lines));
