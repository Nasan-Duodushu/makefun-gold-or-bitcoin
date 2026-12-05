// Gold or Bitcoin: One Line, One Year Out — at most 140 characters.
// Pick one store of value for a year from today and give a concrete
// reason. Facts at prep (Finnhub, 2026-12-05): Bitcoin fell ~40% in a
// month on a quantum-safe headline that never mentioned Bitcoin.
// Pick: gold — and face the risk head-on: a store of value should not
// need a rumor to hold still.
import * as fs from "node:fs";

const PICK = "Gold";
const REASON =
  "Bitcoin fell 40% in a month on a headline that never mentioned Bitcoin.";

function buildLine(): string {
  return `${PICK}: ${REASON} A store of value should not need a rumor to hold still.`;
}

const line = buildLine();
const chars = [...line].length;

const results = [
  ["length 1-140", chars >= 1 && chars <= 140],
  ["names its pick", line.startsWith("Gold:")],
  ["concrete reason", /40%/.test(line) && /headline/.test(line)],
  ["faces the risk", /should not need a rumor/.test(line)],
  ["tight, no padding", line.split(" ").length <= 32],
  ["single line", !line.includes("\n") && line.trim() === line],
].reduce<string[]>((bad, [name, ok]) => (ok ? bad : [...bad, name as string]), []);

if (results.length > 0) throw new Error(`gate failed: ${results.join(", ")}`);

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
