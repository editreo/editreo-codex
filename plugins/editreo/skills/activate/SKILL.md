---
name: activate
description: Activate an Editreo license key on this computer. Use when the user gives a key starting with ER- or asks to activate Editreo.
---

> Codex: `editreo` in this skill means the Editreo CLI, `node "<folder of this SKILL.md>/../../bin/editreo"` (the Editreo session note prints the full command). Run every `editreo` command outside the sandbox with network access: it calls api.editreo.com and keeps the license in ~/.editreo.

Run `editreo activate <the ER- key from the user's message>` in the shell and report the result in one or two lines.
If no key was given, ask the user for the key from their Editreo welcome email.
If it fails with "device limit reached", tell the user to email support to reset devices.
