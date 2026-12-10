import { mkdirSync, writeFileSync } from "node:fs";

// One short letter to a friend after their first crypto mistake.
// One lesson only: only ever put in money you can truly afford to lose.
const letter = [
  "Hey,",
  "",
  "I heard what happened, and I'm sorry. That sick feeling in your stomach after you hit send is one I know well. It doesn't mean you're foolish. It means you cared, and moved too fast.",
  "",
  "Here's the one thing I wish someone had told me before my first mistake: only ever put in money you can truly afford to lose. Not rent money, not money you'll need next month — money you could watch disappear and still sleep. The rest is noise.",
  "",
  "You haven't ruined anything. You learned it early, while it was still small enough to survive. Take a breath. When you're ready, we'll go slow together.",
  "",
  "I'm here.",
  "— Your friend",
].join("\n");

// Warmth beats cleverness: this reads like a person who has been there.
const MAX_CHARS = 700;

function main(): void {
  if (letter.length < 1 || letter.length > MAX_CHARS) {
    throw new Error(`letter must be 1-${MAX_CHARS} characters, got ${letter.length}`);
  }
  if (letter.trim().length === 0) {
    throw new Error("letter must not be only white space");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", letter, "utf8");
  writeFileSync("entry.txt", letter, "utf8");
  process.stdout.write(letter + "\n");
}

main();
