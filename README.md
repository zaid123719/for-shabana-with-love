# For Shabana, With Love ♡ — The Rosewater Edit

A personal birthday microsite made by Zaid for Shabana. This revision is a **fresh visual direction**, not a colour-only edit: a pearl-ivory and rosewater canvas, deep berry accents, champagne details, fashion-editorial typography, a photo-led birthday hero, asymmetrical memory frames, warm stationery, botanical wishes and a quiet pearl closing scene.

## Windows quick start

1. Download the ZIP and choose **Extract All**.
2. Open the extracted `shabana-birthday-atelier` folder.
3. Double-click `preview.bat`.
4. Edge should open at `http://127.0.0.1:4173/` (or the next available port between 4173 and 4190).
5. Keep the black command window open while previewing. Press **Ctrl + C** in that window to stop the local server.

Do not double-click `index.html` and do not run `preview.bat` from inside the ZIP. The launcher changes into its own project directory before starting the server.

## Rosewater redesign (24 December 2026)

- Re-art-directed the page into a pearl-ivory / rosewater / berry / champagne editorial theme.
- Replaced the two featured photos with the latest two images supplied by Zaid: `images/couple.webp` and `images/flowers-memory.webp`.
- The birthday countdown is configured for 24 December 2026, 00:00 Asia/Kolkata; on the birthday it displays the birthday-day message.

## What changed in this redesign

- Replaced the old couple photo with the newly supplied birthday portrait (`image(20261223-181921).webp`).
- Replaced the old bouquet image with the newly supplied flowers-and-gifts photograph (`image(20261223-181925).webp`).
- Kept the original supplied `love-story.mp3` track and made it manual-play only; it never autoplays.
- Changed the visual system to **pearl ivory / rosewater pink / deep berry / warm vellum / champagne gold**, with dark berry chapters used selectively for contrast.
- Reworked the opening into an asymmetrical invitation spread, the hero into a photo-led birthday campaign, and the other chapters into distinct compositions instead of repeating the same card layout.
- Preserved the full birthday letter, playful notes, appreciation messages, duas, promises, gift reveal and exact final quotation.
- Preserved the final visible message exactly: “Some gifts are opened once. Some little memories stay forever.” / “— With love, Zaid. ❤️” No footer or extra message follows it.

## Photo assets

The two user-supplied files are installed at:

- `images/couple.webp` — the birthday portrait with the illuminated “Happy Birthday Shabana” backdrop; used in the hero and the first memory frame.
- `images/flowers-memory.webp` — the bouquet and gift presentation; used in the second memory frame.

These are the **last two images supplied for this revision**. They replace the previous two photographs. If you want to swap either later, keep the same filenames and dimensions can vary; the page uses responsive `object-fit` treatment.

The memory section is intentionally a curated two-photo editorial spread. The personal upload tiles have been removed so the page stays focused on the two selected photographs. To change either photograph later, replace the corresponding file in `images/` while keeping its filename.

## Music

The user-supplied instrumental track is included as `audio/love-story.mp3`. The visitor must tap **OUR SONG** to play or pause it. It is not autoplayed. Confirm you have permission to publish the track if deploying the site publicly.

## Birthday countdown

The target is midnight on **24 December 2026, Asia/Kolkata** (`2026-12-24T00:00:00+05:30`). The code shows a live countdown before the birthday, a birthday-day greeting during 24 December in India, and an evergreen message after the day has passed.

Test instants can be simulated by adding one query parameter:

- `?birthdayTestAt=2026-12-23T18:00:00Z` — before the birthday.
- `?birthdayTestAt=2026-12-24T06:00:00Z` — during the birthday in India.
- `?birthdayTestAt=2026-12-25T06:00:00Z` — after the birthday.

Remove the query string for the normal live countdown.

## GitHub Pages deployment

This is a static HTML / CSS / JavaScript site and requires no npm build.

1. Create a GitHub repository.
2. Upload the **contents** of this folder into the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, choose `main` and `/ (root)`, then Save.
5. Open the published URL on desktop and a phone.
6. Send the URL to yourself on WhatsApp first to check its link preview.

Before sharing publicly, change `og:image` in `index.html` to the full absolute URL of `assets/social-preview.png`, e.g. `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/assets/social-preview.png`. The supplied preview artwork is 1200 × 630.

## Design and technical notes

- Fonts: Cormorant Garamond for editorial headings, Manrope for body text, and Great Vibes for selected script accents. They are requested from Google Fonts, with system fallbacks if the connection is unavailable.
- The rose-quartz heart is original layered SVG artwork with depth, highlights and subtle motion. It is **3D-inspired**, not a literal four-dimensional object or a live WebGL gemstone.
- The design uses CSS, vanilla JavaScript and responsive image framing; no large runtime 3D dependency is required.
- Reduced-motion preferences are respected. Navigation, controls and notes are keyboard accessible.
- The site does not add analytics or tracking and does not collect personal information.

## Preview captures

The `previews/` directory contains screenshots of this Rosewater birthday revision:

- `01-invitation.jpg` — pearl / rosewater invitation with the envelope.
- `02-home-desktop.jpg` — photo-led birthday hero on desktop.
- `03-rose-quartz.jpg` — faceted heart interlude.
- `04-memory-room.jpg` — both latest supplied photographs in the editorial gallery.
- `05-letter.jpg` — the birthday letter on stationery.
- `06-mobile-390.jpg` — the main experience at 390px.
- `07-mobile-320.jpg` — the main experience at 320px.
- `08-final-scene.jpg` — the quiet closing quotation scene.

`TEST-RESULTS.md` records the checks performed and the remaining checks for a physical device or published site.

