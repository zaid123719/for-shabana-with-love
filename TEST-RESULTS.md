# Test results — The Rosewater Edit

**Revision date:** 24 December 2026 (Asia/Kolkata)  
**Birthday target:** 24 December 2026, 00:00 Asia/Kolkata

## Source and asset checks

- `node --check app.js`: passed.
- Combined CSS (`styles.css`, `styles-atelier.css`, `styles-rosewater.css`) parsed with zero top-level syntax errors.
- `index.html` was parsed in headless Chromium; the invitation button and key page landmarks were present.
- The hero portrait is the exact latest supplied image at 1199 × 1312 (`images/couple.webp`).
- The flowers-and-gifts image is the exact latest supplied image at 1222 × 1287 (`images/flowers-memory.webp`).
- The supplied `audio/love-story.mp3` is present and only plays after the visitor taps OUR SONG.
- The final quotation and signature are exact; no footer or extra paragraph follows the final screen.
- The ZIP archive was validated with the ZIP integrity check.

## Browser-harness checks

The authored HTML, CSS, JavaScript and supplied photos were exercised in headless Chromium. Local image paths were embedded as data URLs for the browser harness, so this is a UI and interaction check rather than a published-hosting test.

Passed:

- Invitation button opens the envelope and reveals the main experience.
- Birthday-day state displays `IT'S YOUR DAY! · HAPPY BIRTHDAY, SHABANA!` on 24 December 2026 in India.
- The new birthday portrait and flowers-and-gifts photo render in their intended sections.
- The optional “YOUR LITTLE MEMORY ROOM” upload subsection and its local file-picker controls are removed; the two featured photographs remain.
- Mobile navigation opens.
- Secret note opens on tap.
- Selecting a garden flower updates the wish text.
- Gift reveal opens and displays the final note.
- No page-level JavaScript errors were reported during the completed 390px interaction check.

## Responsive checks

- 1440 × 900: no horizontal overflow in the desktop browser check.
- 390 × 844: `scrollWidth` equals viewport width; no horizontal overflow.
- 320 × 720: `scrollWidth` equals viewport width; no horizontal overflow in the layout capture.
- Mobile hero uses the supplied birthday photograph first, followed by heading and primary action.

## Not verified

- Running `preview.bat` on Zaid's actual Windows computer in this revision.
- Physical Android and iPhone rendering.
- Live GitHub Pages deployment.
- WhatsApp / Open Graph crawler preview after publishing.
- Google Fonts delivery on each visitor's network.

The site is static HTML/CSS/JavaScript. The rose-quartz heart is layered SVG artwork with faceted depth and parallax, not a literal four-dimensional or live WebGL object. The local preview launcher uses the project folder as its server root.

## Focused revision — remove optional photo-upload subsection

- `node --check app.js`: passed after removing the local file-picker handler.
- HTML structure check: passed; the curated gallery still contains exactly two featured photographs.
- Markup check: passed; no `YOUR LITTLE MEMORY ROOM` heading, upload tiles, privacy note, or `data-memory-input` controls remain.
- Continuity check: passed; the appreciation wall, letter, and gift sections remain in the document after the gallery.
- The photo lightbox markup and keyboard/photo-click handlers were preserved. A fresh interactive browser re-run was blocked by this workspace's browser navigation restriction, so no new browser-runtime claim is made for this small revision.
