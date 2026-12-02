// The Alarm Clock's Funniest Excuse — entry program (program/v1).
//
// Writes ONE line to <OUTPUT_DIR>/entry.txt (default /output/entry.txt):
// a funny, first-person excuse from the alarm clock itself for failing
// to wake its owner. Deterministic: every run writes the exact same
// bytes — no randomness, no clock, no network, no trailing newline,
// no BOM.
//
// --- 3 candidate variants (genuinely different approaches) ---
// V1 — the clock goes on strike (79 chars):
//      "I filed a formal complaint: you hit me nine times before 7am.
//       I went on strike."
//      Union/strike angle: the clock as an abused worker. Rejected:
//      the punch ("went on strike") is predictable once the complaint
//      is filed, and "you hit snooze" is the snooze cliché in a suit.
// V2 — the clock obeyed a sleep-talking owner (84 chars):
//      "You mumbled five more minutes in your sleep, and honestly,
//       it sounded like an order."
//      Obedience angle: the clock did exactly what it was told.
//      Rejected: clever, but the joke needs a second beat to land —
//      the reader has to work out that the "order" came from a dream —
//      so it fails the judge's "lands on the first read" test.
// V3 — the clock eloped with the phone alarm (CHOSEN, 78 chars):
//      "Sorry — your phone's alarm and I eloped at 6am. We're very
//       happy. You're late."
//      Chosen because: (1) most on-brief — a first-person excuse
//      from the clock itself for a missed wake-up, not a description
//      of one; (2) most original — no snooze button, no dead battery,
//      no "I overslept": a love story between two alarms, a twist no
//      other entry will have; (3) the punch lands in one read —
//      "eloped" is the surprise, and "You're late" is the clock
//      shrugging off the blame with a personality of its own.
//
// Chosen line: 78 characters / 80 bytes (the em dash is 3 bytes in
// UTF-8; the apostrophes are plain ASCII), inside the 1-100 character
// gate; single line, no trailing newline, no BOM — verified by running
// the program twice and diffing.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry \u2014 your phone's alarm and I eloped at 6am. We're very happy. You're late.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
