import { mkdirSync, writeFileSync } from "node:fs";

// Entry for "Last Words at 1 Percent": a single original line — a phone's
// last words as its battery hits 1%. It spends its final percent doing its
// owner one last favour. It is written verbatim, with no trailing newline,
// so the gate sees exactly the line itself.
const lastWords =
  "My last act: deleting your search history. You're welcome. Goodbye.";

// The kit caps a one-liner entry at 200 characters. Fail loudly here,
// before anything is written, rather than shipping a silently rejected
// over-long line.
const MAX_ENTRY_CHARS = 200;

function validateLastWords(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (line.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry line is ${line.length} chars, over the ${MAX_ENTRY_CHARS}-char limit`,
    );
  }
  if (line !== line.trim() || line.endsWith("\n")) {
    throw new Error("entry line must have no leading/trailing whitespace");
  }
}

function emit(dir: string | undefined): void {
  if (!dir) return;
  // Validate once, up front, so a bad line never reaches the output file.
  validateLastWords(lastWords);
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, lastWords, "utf8");
  } catch {
    // A missing or unwritable directory is not fatal; try the other one.
  }
}

emit(process.env.MAKEFUN_OUTPUT_DIR);
emit("/output");
