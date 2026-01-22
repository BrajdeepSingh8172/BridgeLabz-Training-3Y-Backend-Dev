// Lab Exercise 2: Log File Analyzer
const fs = require("fs");
const readline = require("readline");

let total = 0, error = 0, warning = 0, info = 0;

const rl = readline.createInterface({
  input: fs.createReadStream("server.log"),
  crlfDelay: Infinity
});

rl.on("line", line => {
  total++;
  if (line.includes("ERROR")) error++;
  else if (line.includes("WARNING")) warning++;
  else if (line.includes("INFO")) info++;
});

rl.on("close", () => {
  const report = `Total: ${total}\nINFO: ${info}\nWARNING: ${warning}\nERROR: ${error}`;
  fs.writeFileSync("summary_report.txt", report);
  console.log("Report generated");
});
