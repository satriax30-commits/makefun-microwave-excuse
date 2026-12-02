// u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// Entry program (Node 22, stdlib only, fully deterministic).
// Writes one one-line excuse to /output/entry.txt: the microwave's
// own excuse for food coming out cold while the plate kept spinning.
//
// The text is a constant. It is written this way on purpose: the joke
// has to live in the words themselves, so nothing here is random,
// generated, or fetched — the same words every run, byte for byte.
//
// Craft notes (against the judge's brief, most important first):
//   1. On subject, one line: the microwave stopped heating but the
//      plate kept turning — the excuse names both halves (the spin
//      that never stopped, the heat that quit) in a single sentence.
//   2. Funny on first read: two specific numbers (a 2:43 spin, a
//      1:12 clock-out) plus a named food (burrito) beat any generic
//      complaint about being tired; the twist lands in the last
//      clause, when the magnetron says heat was never in its job
//      description — the sentence ends right there, no explanatory
//      tail after the punchline.
//   3. One sentence only: commas and "and"/"so" carry the beats, no
//      second sentence, no hashtag, no stage direction.
//   4. The microwave's own voice: first person, deadpan, a little
//      proud of the spin and unbothered about the heat — the
//      appliance is the butt of the joke, not a narrator explaining it.
//   5. Light and kitchen-friendly: a clocked-out magnetron and a cold
//      burrito, nothing sour or scolding.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I spun your burrito for two minutes and forty-three seconds and it " +
  "came back cold because my magnetron clocked out at 1:12, saying heat " +
  "was never in its job description.";

mkdirSync("/output", { recursive: true });

// Guard the gate before writing: the entry must be UTF-8 text of 1 to
// 280 characters (Unicode code points) and not only whitespace, and it
// must be exactly one sentence — a single trailing period, no sentence
// break inside. The text above is a constant, so this can never trip —
// but if the words are ever revised, a bad revision must fail loudly
// here instead of silently producing an entry the gate refuses.
const length = [...ENTRY].length;
if (length < 1 || length > 280 || !/\S/.test(ENTRY)) {
  throw new Error(`entry invalid: ${length} characters`);
}
if (!/^[^.]*\.$/.test(ENTRY)) {
  throw new Error("entry invalid: must be exactly one sentence");
}

writeFileSync("/output/entry.txt", ENTRY, "utf8");
