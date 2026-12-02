import { mkdirSync, writeFileSync } from "node:fs";

// Entry for "Last Words at 1 Percent": a single original line — a phone's
// last words as its battery hits 1%. It spends its final percent doing its
// owner one last favour. It is written verbatim, with no trailing newline,
// so the gate sees exactly the line itself.
const lastWords =
  "My last act: deleting your search history. You're welcome. Goodbye.";

function emit(dir: string | undefined): void {
  if (!dir) return;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(`${dir}/entry.txt`, lastWords, "utf8");
  } catch {
    // A missing or unwritable directory is not fatal; try the other one.
  }
}

emit(process.env.MAKEFUN_OUTPUT_DIR);
emit("/output");
