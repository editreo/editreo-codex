# Editreo for Codex

Editreo video editing styles for Codex in the ChatGPT desktop app: raw talking-head video in, finished 9:16 reel out.
Needs an Editreo subscription key from [editreo.com](https://editreo.com).

Website: [editreo.com](https://editreo.com) · Styles: [editreo.com/styles](https://editreo.com/styles/) · Setup guide: [Edit videos with ChatGPT](https://editreo.com/guides/edit-videos-with-chatgpt/)

## Install (once per computer)

1. In the ChatGPT desktop app, open **Settings > Plugins**, click **Add**, then **Add a marketplace**.
   In **Source** paste `editreo/editreo-codex` and click **Add marketplace**.
   (Codex CLI: `codex plugin marketplace add editreo/editreo-codex`.)
2. On the **Personal** tab, click **+** next to **Editreo**.
3. Open **Settings > Hooks**, click Editreo's **need review**, then **Trust all**. Editreo needs its hooks for the license check.
4. Click **ChatGPT** at the top left, choose **Codex**, and start a **New chat** in your video folder.
   Use Codex, not the **Work** tab: Work runs in the cloud and can't edit files on your computer. Send your activation line from app.editreo.com > My key:

   ```
   $editreo:activate ER-XXXX-XXXX-XXXX-XXXX
   ```

5. Then send `$editreo:setup` once. Codex installs the free video tools (about five minutes).

When Codex asks to run an Editreo command outside the sandbox, check it starts with `node` and ends with `editreo`, then click **Allow once**.

## Edit a video

Type `$` to pick a style, for example:

```
$editreo:neon-frame edit C:\Videos\raw.mp4
```

Codex shows a scene plan and board first; say "looks good, render it" or ask for changes.
`$editreo:styles` lists the styles in your plan.

## Update

Settings > Plugins > Editreo marketplace > **Upgrade** (CLI: `codex plugin marketplace upgrade editreo`), then trust the hooks again if asked.

Editreo is for personal use with your own subscription. The styles are licensed, not sold.
