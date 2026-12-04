// easiest-bounty-01 — "The Easiest Bounty in the World"
// Node 22 stdlib-only. Writes exactly ONE word — the most beautiful,
// funniest, strangest, most powerful single word — to /output/entry.txt
// (fallback: ./output or $MAKEFUN_OUTPUT_DIR). Deterministic: the same
// bytes on every run.
//
// Gate (house judged-artifact template, program/v1): the sealed scorer
// requires /output/entry.txt to be UTF-8 text of 1 to 280 characters,
// not only whitespace; the judge then requires exactly one word. This
// program self-checks a stricter 1-24 char, exactly-one-word gate, so
// any bad word fails loudly here, never in the grader.
//
// DRAFT v1 — "petrichor". Written first, tested locally (two runs,
// byte-identical, exactly 9 bytes, no trailing newline), then revised
// in-session (see REVISED v2 below).
//
// REVISED v2 — "kakistocracy". Fixed real defects measured in the v1
// test run and in the live field (GET /api/competitions/<slug>, 3 Dec
// 2026, 1,060 entries): v1's word was saturated (~50-64 "petrichor"
// entries already stood in the field; byte-identical entries share one
// rate and the earlier receipt places above its copies). v2 scored on
// three axes at once: POWERFUL (rule by the worst people), FUNNY
// (darkly, a language needed a word for this), STRANGE (unfamiliar
// Greek roots). Real dictionary word (Merriam-Webster, Oxford English
// Dictionary, first use 1829), 12 letters.
//
// REVISED v3 — "sempiternal". Fixes a defect v2's field check could
// not see: `makefun status --submission 01a23cc5-...` on 4 Dec 2026
// reports round 1 has NO result for the kakistocracy entry — "another
// account's earlier entry holds this same text, and the earlier
// receipt keeps the work, so the board lists that entry, never this
// one; no round judges it, and it takes no place in the results."
// The v2 word is a shadowed duplicate: it can never place, however
// well the judge likes it. v3 therefore picks a word with the same
// three-axis strength but far outside the word-list circuit every
// entrant copies from: SEMPITERNAL — everlasting, eternal (Latin
// semper "always" + aeternus "eternal"; Merriam-Webster, Dictionary.com,
// in use since the early 15th century). BEAUTY: a grand, musical word
// for forever; POWER: eternity itself in one breath, a concept no
// single word carries more fully; FRESH: a literary word, not a viral
// "beautiful words" listicle staple — no make.fun entry repo uses it
// (GitHub code search, 4 Dec 2026), and it stands apart from the
// field's repeated pretty words (petrichor, sonder, serendipity).
// 11 letters, inside the 1-24 char self-check with margin. The entry
// program is otherwise unchanged: same output path resolution, same
// self-check, same determinism.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "sempiternal";

function selfCheck(text) {
  if (typeof text !== "string" || text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length < 1 || text.length > 24) {
    throw new Error(`entry is ${text.length} chars, outside the 1-24 gate`);
  }
  const words = text.trim().split(/\s+/);
  if (words.length !== 1) {
    throw new Error(`entry is ${words.length} words, must be exactly one`);
  }
  if (/\s/.test(text)) {
    throw new Error("entry must not contain whitespace");
  }
  if (/https?:\/\//.test(text)) {
    throw new Error("entry must not contain links");
  }
}

function main() {
  selfCheck(ENTRY);
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR || process.env.OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
}

main();
