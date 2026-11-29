// Codex SessionStart: `editreo` isn't on PATH in Codex, so give the model the full CLI command first,
// then print the shared status lines from session-start.mjs. Never blocks the session.
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("../bin/editreo", import.meta.url));
process.stdout.write(`Editreo CLI: node "${cli}" (the Editreo skills write it as \`editreo\`). Run it, \`editreo doctor\` included, with escalated permissions outside the sandbox: inside the sandbox it can't reach api.editreo.com or ~/.editreo, and Windows hides winget and other installed tools, so the status below is from a normal run.\n`);
await import("./session-start.mjs");
