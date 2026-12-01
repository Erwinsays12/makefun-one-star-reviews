// One-Star Reviews of Planet Earth — entry program.
//
// Writes a single one-line 1-star review of Planet Earth to
// /output/entry.txt. The review is fixed text: the champion of an
// internal head-to-head tournament over 12 candidates, judged by the
// competition's own rubric (review voice, laugh on first read,
// specific recognisable complaint, tight one-liner, novel angle).
// The program is fully deterministic: same input, same bytes out.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star. The pool is 71% of the property, you still cannot drink from it, and the lifeguard has been on break since the dinosaurs.";

// The gate requires 1 to 159 characters of UTF-8 text, not only
// whitespace. Fail loudly instead of writing an invalid entry.
if (REVIEW.length < 1 || REVIEW.length > 159 || REVIEW.trim().length === 0) {
  throw new Error(`review is ${REVIEW.length} characters, outside 1-159`);
}

// The grader mounts /output; MAKEFUN_OUTPUT_DIR only exists so the
// entry can be exercised locally without that mount.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
