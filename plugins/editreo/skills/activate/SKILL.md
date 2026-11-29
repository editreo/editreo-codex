---
name: activate
description: Activate an Editreo license key on this computer. Use when the user gives a key starting with ER- or asks to activate Editreo.
---

> Codex: `editreo` in this skill means the Editreo CLI, `node "<folder of this SKILL.md>/../../bin/editreo"` (the Editreo session note prints the full command).
> Run every `editreo` command, `editreo doctor` included, and every setup install command (winget, brew, pip, npm) with escalated permissions, outside the sandbox, with network access. Inside the sandbox Windows hides winget and other installed tools, so `editreo doctor` wrongly reports them MISSING; never tell the user to install a tool based on a sandboxed doctor run.

Run `editreo activate <the ER- key from the user's message>` in the shell and report the result in one or two lines.
If no key was given, ask the user for the key from their Editreo welcome email.
If it fails with "device limit reached", tell the user to email support to reset devices.
