# Shruti Karpe — Portfolio ("The Drawing Set")

The whole site works like an architect's drawing set. The menu is a **sheet index** (A-00 to A-06), every section has a **title block**, and headings get **dimension lines** that draw themselves. A **site walk** through the Kirtishree campus has a minimap and a tape measure.
The **Day / Blueprint** switch turns the paper into a blueprint, and every AutoCAD drawing turns into a blueprint too.

It uses plain HTML, CSS and JavaScript, with no frameworks and no build step. It works on GitHub Pages as is.

## Pages
| File | What it is |
|---|---|
| `index.html` | A-00 Cover · A-01 About · A-02 Education · A-03 Experience · A-04 Projects register · W-01 Site walk · M-01 Method · A-05 Drawing board (filters + full-screen viewer) · A-06 Contact |
| `project.html?p=kirtishree` / `residence` / `university` | Project page with drawing ↔ built sliders, sheets grouped by type, sticky sheet tabs and a full-screen viewer |
| `404.html` | "This sheet isn't drawn yet" |

## Deploy on GitHub Pages
1. Create a repository, for example `shruti-karpe`.
2. Upload **everything in this folder** and keep the folder structure.
3. Go to **Settings → Pages**, set Source to *Deploy from a branch*, choose `main` / `root` and click **Save**.
4. After about a minute, the site is live at `https://<username>.github.io/shruti-karpe/`.

To preview locally, run `python -m http.server` in this folder and open http://localhost:8000.

## Editing
- **All text** (profile, education, experience, projects, captions, site walk): `assets/js/data.js`
- **Header, sheet index, section text**: edit `_src/build.py`, then run `python _src/build.py`. You can also edit the HTML files directly.
- **Years of practice** are calculated automatically from `PROFILE.since`.

## Adding a project or images
1. Save two WebP files in `assets/img/`: `name.webp` (about 1800 px) and `name-s.webp` (about 760 px).
2. Add the width and height of `name.webp` to `assets/js/sizes.js`.
3. Add the image to a project in `data.js` as `["name", "dwg" | "photo" | "render", "caption"]`.
   Images marked `dwg` turn into blueprints in night mode.
4. **P-04 Personal work** is a placeholder in the register (`window.PERSONAL` in data.js). Replace it with thesis work or sketches.

## Notes
- The images were cropped from the portfolio PDF at 150 dpi. For sharper results, replace them with the original exports using the same file names.
- Date of birth and home address are deliberately **not** published.
- Fonts come from Google Fonts: Fraunces, Manrope, JetBrains Mono and Caveat.
- Reduced-motion settings are respected. The crosshair cursor only appears with a mouse.
