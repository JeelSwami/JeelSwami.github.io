# jeelswami.github.io

My profile page, live at https://jeelswami.github.io/.

The background is a lattice of spins with alternating order, drawn on a canvas. A slow spin wave runs through it, spins near the pointer turn toward it, and a click sends out a ring that kicks each spin as it passes. Visitors who prefer reduced motion get a still frame.

The page is plain HTML, CSS and JavaScript with no build step and no third-party requests. It's available in English and German.

## Files

| Path | Contents |
|---|---|
| `index.html`, `style.css`, `app.js` | The page, its styles, and the animation and language switch |
| `content.js` | Text in both languages, copied from the content files of [cloud-resume](https://github.com/JeelSwami/cloud-resume) |
| `assets/qr-cv.svg`, `assets/qr-cv.png` | QR code that opens the CV at https://jeelswami.github.io/cloud-resume/ |

## Run it locally

```bash
python3 -m http.server 8811
```

Then open http://localhost:8811/.
