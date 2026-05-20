# r-hari-shankar.github.io

Personal portfolio for R Hari Shankar — Data Scientist II @ Navi, IIT Delhi CS '23.

Static single-page site. No build step, no dependencies.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deploy (GitHub Pages)

This repo is named `r-hari-shankar.github.io`, so GitHub Pages publishes
the `main` branch at `https://r-hari-shankar.github.io` automatically.

```bash
git push origin main
```

## Files

- `index.html` — content
- `assets/styles.css` — modern minimal dark theme
- `assets/script.js` — reveal on scroll, sticky header
- `assets/resume.pdf` — downloadable resume
- `assets/favicon.svg` — RH monogram
- `.nojekyll` — disables Jekyll on Pages
