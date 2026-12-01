// ponytail: Next 16.4's static export writes each segment prefetch payload as
// `__next.<segment>/<file>`, but its client fetches `__next.<segment>.<file>`,
// so every visit logged 404s. Copy each payload to the name the client asks
// for. Delete this once Next exports the dotted names itself.
import { cpSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (!statSync(path).isDirectory()) continue;
    if (!name.startsWith("__next.")) {
      walk(path);
      continue;
    }
    for (const file of readdirSync(path)) {
      if (statSync(join(path, file)).isFile()) cpSync(join(path, file), join(dir, `${name}.${file}`));
    }
  }
}

walk(fileURLToPath(new URL("./out/", import.meta.url)));
