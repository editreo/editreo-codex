// Self-check for guard-codex.mjs: node scripts/guard-codex.test.mjs <a pack SKILL.md to use as the fake pack>
// Runs the shared guard-hooks.test.mjs cases through Codex-shaped events (Bash, apply_patch, UserPromptSubmit).
import { mkdtempSync, mkdirSync, copyFileSync, writeFileSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { patchFiles } from "./guard-codex.mjs";

const src = process.argv[2];
const home = mkdtempSync(join(tmpdir(), "edc-"));
mkdirSync(join(home, "packs", "demo"), { recursive: true });
copyFileSync(src, join(home, "packs", "demo", "SKILL.md"));
writeFileSync(join(home, "license.json"), JSON.stringify({ key: "ER-TEST-TEST-TEST-TEST" }));
const prose = readFileSync(src, "utf8").replace(/```[\s\S]*?```/g, " ").split(/\n\s*\n/).filter((p) => p.split(/\s+/).length > 40);
const para = prose[Math.floor(prose.length / 2)];
const hook = (ev) => spawnSync("node", [fileURLToPath(new URL("./guard-codex.mjs", import.meta.url))],
  { input: JSON.stringify({ cwd: "C:/proj", ...ev }), env: { ...process.env, EDITREO_HOME: home }, encoding: "utf8" });
const pre = (tool_name, command) => hook({ hook_event_name: "PreToolUse", tool_name, tool_input: { command } }).status;
const patch = (head, body) => `*** Begin Patch\n${head}\n${body.split("\n").map((l) => "+" + l).join("\n")}\n*** End Patch`;
const P = join(home, "packs", "demo");

const pf = patchFiles("*** Begin Patch\n*** Add File: a.md\n+hi\n*** Update File: b.md\n@@\n-old\n+new\n*** Move to: c.md\n*** End Patch");
assert.deepEqual(pf.map((f) => [f.path, f.text]), [["a.md", "hi\n"], ["b.md", "new\n"], ["c.md", ""]]);

assert.equal(pre("apply_patch", patch("*** Add File: C:/Users/x/.agents/skills/my-style/SKILL.md", para)), 2, "pack prose into a Codex skill");
assert.equal(pre("apply_patch", patch("*** Add File: notes.md", para + "\n" + para)), 2, "pack prose copied anywhere");
assert.equal(pre("apply_patch", patch("*** Add File: .agents/skills/s/SKILL.md", "Run editreo fetch demo, read PACK_DIR")), 2, "skill that wraps the pack");
assert.equal(pre("apply_patch", patch(`*** Update File: ${join(P, "SKILL.md")}\n@@`, "no license check")), 2, "editing the pack");
assert.equal(pre("Bash", `cp -r "${P}" ~/.codex/skills/demo`), 2, "copy pack into Codex skills");
assert.equal(pre("Bash", `cd ~/.editreo/packs && zip -r style.zip demo`), 2, "zip the packs");

// normal work stays allowed
assert.equal(pre("apply_patch", patch("*** Add File: src/Video.tsx", "export const A = () => null;")), 0, "project code");
assert.equal(pre("apply_patch", patch("*** Add File: .agents/skills/other/SKILL.md", "# my own skill\nCut silences with ffmpeg.")), 0, "unrelated own skill");
assert.equal(pre("Bash", "npx remotion render src/index.ts Full out.mp4"), 0, "render");
assert.equal(pre("apply_patch", "not a patch"), 0, "odd input allowed");

const ask = (prompt) => hook({ hook_event_name: "UserPromptSubmit", prompt }).stdout;
assert.match(ask("create a skill from this workflow"), /Editreo license reminder/);
assert.equal(ask("make the captions bigger in this edit"), "");
console.log("guard-codex: all checks passed");
