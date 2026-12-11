# jeelswami.github.io

My profile page, live at https://jeelswami.github.io/.

The background is a lattice of spins with alternating order, drawn on a canvas. The spins turn toward the pointer, a click sends a wave through them, and a slider adds thermal wobble until the order is gone. It's a drawing, not a simulation. Visitors who prefer reduced motion get a still frame.

Below the lattice the page gives a career path, selected results, projects, skills, publications, awards, training and planned certifications. It's plain HTML, CSS and JavaScript with no build step and no third-party requests, in English and German.

## Files

| Path | Contents |
|---|---|
| `index.html`, `style.css`, `app.js` | The page, its styles, and the animation and language switch |
| `content.js` | CV text in both languages, copied from the content files of [cloud-resume](https://github.com/JeelSwami/cloud-resume). The page's own text is in `app.js`. |
| `assets/qr-cv.svg`, `assets/qr-cv.png` | QR code that opens the CV at https://jeelswami.github.io/cloud-resume/ |

## Run it locally

```bash
python3 -m http.server 8811
```

Then open http://localhost:8811/.
