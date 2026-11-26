const fs = require("node:fs");
const path = require("node:path");

const TITLE = "Senior Penguin Relocation Coordinator";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

function main() {
  if (typeof TITLE !== "string") {
    throw new Error("title must be a string");
  }
  const chars = [...TITLE];
  if (chars.length < 1 || chars.length > 60) {
    throw new Error("title must be 1 to 60 characters, got " + chars.length);
  }
  if (TITLE.trim().length === 0) {
    throw new Error("title must not be only whitespace");
  }
  if (TITLE.includes("\n") || TITLE.includes("\r")) {
    throw new Error("title must be a single line");
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, TITLE, "utf8");
  fs.chmodSync(OUT_FILE, 0o644);
}

main();
