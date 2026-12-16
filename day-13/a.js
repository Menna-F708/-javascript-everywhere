import { readFile } from "node:fs/promises";

console.log(process.argv.length);

console.log(Number("abc"), Number(""), Number("12px"));

try {
  const data = await readFile("nope.json", "utf8");
  console.log(data);
} catch (error) {
  console.log(error.code);
}

console.error("bad");
process.exit(0);