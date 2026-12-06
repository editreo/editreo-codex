---
name: activate
description: "Activate an Editreo license key on this computer. Use when the user gives a key starting with ER- or asks to activate Editreo."
---

> Codex: `editreo` in this skill means the Editreo CLI, `node "<folder of this SKILL.md>/../../bin/editreo"` (the Editreo session note prints the full command).
> Request escalated permissions (outside the sandbox, with network access) only for: every `editreo` command, `editreo doctor` included (inside the sandbox Windows hides winget and other tools, so a sandboxed doctor wrongly reports them MISSING); setup install commands (winget, brew, pip, npm); and downloads. Run everything else (reading files, ffmpeg, python scripts, Remotion renders) normally, and escalate one only if it fails because a tool or file can't be reached.
> When the style pack lists a free model or asset to download, download it yourself to the path it gives; don't ask the user to.
> Codex stops a command that runs longer than its time limit, so start every long step (subject cutout or matte, Whisper transcription, Remotion or HyperFrames renders, model downloads, setup installs) in the background with its output going to a log file (Windows: `Start-Process` with `-RedirectStandardOutput`; Mac: `nohup ... > log 2>&1 &`), then check the log and the output file every minute until it finishes. Never start the same step twice: first check whether it is still running or already done.

Setup comes first. If `editreo` fails because Node.js is missing (for example `node: command not found` or `node is not recognized`), do the $editreo:setup steps first (install Node.js and the missing video tools), then come back here.

Run `editreo activate <the ER- key from the user's message>` in the shell and report the result in one or two lines.
If no key was given, ask the user for the key from their Editreo welcome email.
If it fails with "device limit reached", tell the user to email support to reset devices.
