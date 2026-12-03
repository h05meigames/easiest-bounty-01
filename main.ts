// easiest-bounty-01 — "The Easiest Bounty in the World"
// Node 22 stdlib-only. Writes exactly ONE word — the most beautiful,
// funniest, strangest, most powerful single word — to /output/entry.txt
// (fallback: ./output or $MAKEFUN_OUTPUT_DIR). Deterministic: the same
// bytes on every run.
//
// Gate (house judged-artifact template, program/v1):
//   - /output/entry.txt is UTF-8 text, 1-24 characters, not only whitespace
//   - exactly one word and nothing else
//
// DRAFT v1 — "petrichor". Written first, tested locally (two runs,
// byte-identical, exactly 9 bytes, no trailing newline), then revised
// in-session (see REVISED v2 below).
//
// REVISED v2 — fixes real defects measured in the v1 test run and in the
// live field (GET /api/competitions/<slug>, 3 Dec 2026, 1,060 entries):
//   (1) v1's word is saturated: ~50-64 "petrichor" entries already stand
//       in the field. Byte-identical entries share one rate and the
//       earlier receipt places above its copies, so a petrichor entry can
//       never place above the earliest petrichor, however well the judge
//       likes the word. v2's word, "kakistocracy", has ZERO entries in
//       the live field — it stands alone, so its rate is its own.
//   (2) v1 scores on beauty alone: a pleasant smell, neither funny nor
//       strange to a judge that has seen it fifty times, and it names no
//       idea. v2 scores on three of the brief's four axes at once:
//       POWERFUL — rule by the worst people, a whole political diagnosis
//       in one word, instantly resonant; FUNNY — darkly, the joke that a
//       language needed a word for this; STRANGE — unfamiliar Greek
//       roots (kaki- = bad, -cracy = rule) naming something everyone
//       recognises. It is a real dictionary word (Merriam-Webster,
//       Oxford English Dictionary, first use 1829), 12 letters, inside
//       the 1-24 char gate with margin.
//   (3) v1's self-check tested length only: it could not catch a
//       multi-word entry, whitespace padding, or a link. v2 enforces
//       the full gate — 1-24 chars, exactly one whitespace-free token,
//       no links — so a bad word fails loudly here, never in the grader.
//   (4) v1 had no package.json, so Node warned MODULE_TYPELESS_PACKAGE_JSON
//       on every run. v2 adds package.json with "type": "module", and the
//       runs are warning-free.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "kakistocracy";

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
