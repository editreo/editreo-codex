---
name: styles
description: "List the Editreo styles and which ones the user's plan includes."
---

> Codex: `editreo` in this skill means the Editreo CLI, `node "<folder of this SKILL.md>/../../bin/editreo"` (the Editreo session note prints the full command).
> Request escalated permissions (outside the sandbox, with network access) only for: every `editreo` command, `editreo doctor` included (inside the sandbox Windows hides winget and other tools, so a sandboxed doctor wrongly reports them MISSING); setup install commands (winget, brew, pip, npm); and downloads. Run everything else (reading files, ffmpeg, python scripts, Remotion renders) normally, and escalate one only if it fails because a tool or file can't be reached.
> When the style pack lists a free model or asset to download, download it yourself to the path it gives; don't ask the user to.
> Codex stops a command that runs longer than its time limit, so start every long step (subject cutout or matte, Whisper transcription, Remotion or HyperFrames renders, model downloads, setup installs) in the background with its output going to a log file (Windows: `Start-Process` with `-RedirectStandardOutput`; Mac: `nohup ... > log 2>&1 &`), then check the log and the output file every minute until it finishes. Never start the same step twice: first check whether it is still running or already done.

Run `editreo list` in the shell and show the result as a short list.
Any style in the list works with `the Editreo `edit` skill <style> <video>`, including new styles that have no skill of their own yet.
