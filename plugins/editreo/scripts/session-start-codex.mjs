// Codex SessionStart: `editreo` isn't on PATH in Codex, so give the model the full CLI command first,
// then print the shared status lines from session-start.mjs. Never blocks the session.
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../bin/editreo", import.meta.url));
process.stdout.write(`Editreo CLI: node "${cli}" (the Editreo skills write it as \`editreo\`). Run it outside the sandbox with network access: it calls api.editreo.com and keeps the license in ~/.editreo.\n`);
await import("./session-start.mjs");
