# Seph Creatives

Personal portfolio website for **Joseph (Seph Creatives)** — Graphics Designer · Photographer · Videographer · Digital Creator.

A static site (HTML / CSS / JavaScript) with a black & white + electric-blue theme.

## Pages
- `index.html` — Landing page
- `work.html` — Portfolio / selected work (filterable gallery + lightbox)
- `about.html` — About, skills, toolkit and brands

## Run locally
It's a plain static site, so any static server works:

```bash
npx serve
```

Then open the printed URL (e.g. http://localhost:3000). You can also just open `index.html` in a browser.

## Structure
```
index.html, work.html, about.html   # pages
styles.css                          # shared styles (theme lives in :root)
script.js, work.js                  # interactions
assets/                             # logo, portrait
assets/work/                        # portfolio images
```
