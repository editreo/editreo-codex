// Codex adapter for the shared guard-hooks.mjs (kept byte-identical to the Claude plugin).
// Codex reports file edits as one apply_patch call (the patch text is in tool_input.command): split it into one
// Write per file and run the shared guard on each. Bash and UserPromptSubmit events pass through unchanged.
// Exit 2 + stderr = blocked. Any internal error allows: never break normal work.
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const GUARD = fileURLToPath(new URL("./guard-hooks.mjs", import.meta.url));

// "*** Add File: p" / "*** Update File: p" / "*** Delete File: p" / "*** Move to: p", added lines start with "+"
export function patchFiles(patch) {
  const out = [];
  let cur = null;
  for (const line of String(patch).split(/\r?\n/)) {
    const f = line.match(/^\*\*\* (?:Add|Update|Delete) File: (.+)$/), mv = line.match(/^\*\*\* Move to: (.+)$/);
    if (f) out.push(cur = { path: f[1].trim(), text: "" });
    else if (mv) out.push(cur = { path: mv[1].trim(), text: "" });
    else if (cur && line.startsWith("+")) cur.text += line.slice(1) + "\n";
  }
  return out;
}

function run(ev) {
  const r = spawnSync(process.execPath, [GUARD], { input: JSON.stringify(ev), encoding: "utf8", env: process.env });
  if (r.stdout) process.stdout.write(r.stdout);
  if (r.status === 2) { process.stderr.write(r.stderr || ""); process.exit(2); }
}

async function main() {
  let raw = "";
  for await (const chunk of process.stdin) raw += chunk;
  const ev = JSON.parse(raw || "{}");
  if (ev.tool_name !== "apply_patch") return run(ev);
  for (const f of patchFiles(ev.tool_input?.command))
    run({ ...ev, tool_name: "Write", tool_input: { file_path: resolve(ev.cwd || ".", f.path), content: f.text } });
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(() => process.exit(0));
