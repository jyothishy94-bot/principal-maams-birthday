# Principal Ma'am's Birthday Tribute

A lightweight, mobile-first birthday tribute website created by the students of **Vijaya Bharathi** to honor **Respected Principal Ma'am**.

## Features

- **Surprise Gate (Screen 1):** Minimal greeting card opening with a quiet tribute label, opening quote, and reveal button. Audio never plays before the button is tapped.
- **Birthday Reveal & Confetti:** Smoothly reveals the tribute screen, starts the tribute song immediately inside the click gesture for mobile compatibility, and runs a soft ~3-second HTML `<canvas>` confetti burst that stops automatically afterward to save battery.
- **Song-Synced Tribute Cards:** 8 chapters synced to the `<audio>` element's `timeupdate` event using the editable `STORY_CUES` array at the top of `script.js`, with smooth crossfades, conditional Telugu lines, clickable 8-dot navigation, and a **Play Again** button when the song ends.
- **A Few Lines Worth Keeping:** 8 unattributed student reflections (English and Telugu with English gloss) with Previous/Next controls, counter, and gentle 7-second auto-rotation that pauses after manual navigation.
- **Sticky Audio Player Bar:** Play/Pause, scrubbable range slider, elapsed/total timer (updates automatically to the real track duration), Replay button, and a polite **Try Again** fallback notice if audio loading is interrupted.

## Soundtrack (`song.mp3`)

The tribute soundtrack is included in the root of the `main` branch as `song.mp3` (renamed from the initial upload `gemini_music.mp3`):

- **Format:** MP3 (MPEG-1 Layer III, 192 kbps CBR, 44.1 kHz, Joint Stereo)
- **Duration:** ~2:59 (`179.383s`)
- **Size:** `4,312,957` bytes (4.11 MiB)
- `script.js` references it via the relative path `const AUDIO_SRC = "./song.mp3";` so it resolves cleanly under GitHub Pages project hosting.
- If you want any chapter card to switch earlier or later to match specific vocal lines, edit the `time` values (in seconds) inside `STORY_CUES` at the top of `script.js`.

## GitHub Pages

- **Live URL:** `https://jyothishy94-bot.github.io/principal-maams-birthday/`
- **Setup:** Enabled from **`main`** / **`/ (root)`** with HTTPS enforced (**Settings → Pages → Build and deployment**).
