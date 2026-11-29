// Hand-in program for "Bangladesh in Numbers" (Node 22, standard library
// only). It copies this repository's app/ and screenshots/ into the output
// directory and writes dossier.json there, using the kit's vendored
// buildDossier library, which must stay unchanged in vendor/.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, "dossier.json"), dossier);
  console.log(`main.ts: wrote dossier.json (${dossier.length} bytes) from app/ and screenshots/`);
} catch (err) {
  console.error(`main.ts: no dossier.json written: ${err.message}`);
  process.exitCode = 1;
}
