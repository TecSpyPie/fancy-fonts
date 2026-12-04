# Fancy Fonts

Type a word and get it in dozens of fancy Unicode styles — **bold, italic, script, gothic, double-struck, small caps, circled** and more. Tap a style to copy it, then paste it anywhere: Instagram, TikTok, WhatsApp, your bio, usernames.

**Live:** https://fancy-fonts.ample.run

Made by **M3VRV** & **King Coder**. Free.

## What it does

- **20 text styles** built from real Unicode characters, so they paste almost everywhere (a few apps or older phones may show the odd box).
- **My Lines** — save your own phrases on the device and tap to copy them later.
- **🎤 Speak** — dictate your text where the browser supports it, otherwise use your keyboard's mic.
- **☆ Save** — keep any styled line to My Lines.
- **🌍 Translate** (optional) — translate your text into another language first, then style it.
- **Add to Home Screen** — installs like an app on iPhone (full-screen, own icon).

## Privacy

Everything stays on your device. Your saved lines live in your browser's local storage and are never sent anywhere.

The **one exception** is the optional Translate feature: when you tap Translate, your text is sent to an online translation service ([MyMemory](https://mymemory.translated.net/)) to convert it. Nothing else in the app uses the internet.

## How it's built

A single self-contained `index.html` — plain HTML, CSS and JavaScript, no build step and no dependencies. Plus `manifest.json` and an app icon for Add-to-Home-Screen.

To run it locally, just open `index.html` in a browser, or serve the folder with any static file server.

## Files

| File | What it is |
|------|------------|
| `index.html` | The whole app |
| `manifest.json` | Web-app manifest (name, icon, standalone display) |
| `apple-touch-icon.png` | Home Screen icon (180×180) |
| `icon-192.png` | Spare 192×192 icon |
