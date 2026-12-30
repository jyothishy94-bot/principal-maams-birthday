# Principal Ma'am's Birthday Tribute

A lightweight, mobile-first birthday tribute website created by the students of **Vijaya Bharathi** to honor **Respected Principal Ma'am**.

## Features

- **Surprise Gate (Screen 1):** Minimal greeting card opening with a quiet tribute label, opening quote, and reveal button. Audio never plays before the button is tapped.
- **Birthday Reveal & Confetti:** Smoothly reveals the tribute screen, starts the tribute song immediately inside the click gesture for mobile compatibility, and runs a soft ~3-second HTML `<canvas>` confetti burst that stops automatically afterward to save battery.
- **Song-Synced Tribute Cards:** 8 chapters synced to the `<audio>` element's `timeupdate` event using the editable `STORY_CUES` array at the top of `script.js`, with smooth crossfades, conditional Telugu lines, clickable 8-dot navigation, and a **Play Again** button when the song ends.
- **A Few Lines Worth Keeping:** 8 unattributed student reflections (English and Telugu with English gloss) with Previous/Next controls, counter, and gentle 7-second auto-rotation that pauses after manual navigation.
- **Sticky Audio Player Bar:** Play/Pause, scrubbable range slider, elapsed/total timer (`0:00 / 3:00`), Replay button, and a polite **Try Again** fallback notice if `song.mp3` has not been uploaded yet.

## Uploading `song.mp3`

This repository intentionally does **not** include a placeholder or empty `song.mp3` file.

To enable the soundtrack:
1. Upload your real audio file directly to the root of the `main` branch named exactly `song.mp3`.
2. Keep `const AUDIO_SRC = "./song.mp3";` in `script.js` as a relative path so it resolves properly under GitHub Pages project hosting.
3. If needed, fine-tune the cue timestamps (in seconds) in `STORY_CUES` inside `script.js` to match the exact song verses.

## GitHub Pages

- **Live URL:** `https://jyothishy94-bot.github.io/principal-maams-birthday/`
- **Setup:** In the repository, go to **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, select **`main`** and **`/ (root)`**, and click **Save**.
