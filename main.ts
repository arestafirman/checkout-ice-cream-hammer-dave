import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Ice cream, a hammer, and a birthday card for Dave \u2014 even I know this is not a party, it is a warning.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
