---
name: styles
description: List the Editreo styles and which ones the user's plan includes.
---

> Codex: `editreo` in this skill means the Editreo CLI, `node "<folder of this SKILL.md>/../../bin/editreo"` (the Editreo session note prints the full command).
> Run every `editreo` command, `editreo doctor` included, and every setup install command (winget, brew, pip, npm) with escalated permissions, outside the sandbox, with network access. Inside the sandbox Windows hides winget and other installed tools, so `editreo doctor` wrongly reports them MISSING; never tell the user to install a tool based on a sandboxed doctor run.

Run `editreo list` in the shell and show the result as a short list.
