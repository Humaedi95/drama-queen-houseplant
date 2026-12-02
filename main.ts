// Drama Queen Houseplant — a single dramatic line from a neglected houseplant.
// The plant's grievance, in its own voice: nineteen days without a drop,
// while everything around it — even a plastic fern — got watered. It has
// now retained legal counsel. Writes the line to /output/entry.txt.
// Deterministic: no network, no randomness, no reads outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const LINE =
  "Nineteen days, no water. You watered the orchid and a plastic fern. A PLASTIC fern. My lawyer is a spider and he says we have a case.";

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
