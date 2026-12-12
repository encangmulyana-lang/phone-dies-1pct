// Phone Dies at 1%: One-Line Joke Contest
// Gate: /output/entry.txt, UTF-8, 1-140 chars, not only whitespace.
import { writeFileSync, mkdirSync } from "node:fs";

const JOKE =
  "My phone hit 1% and I spent its last seconds begging a wall socket like it owed me money, then it died mid-text: 'ok see you at—'.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${JOKE.length} chars to /output/entry.txt`);
