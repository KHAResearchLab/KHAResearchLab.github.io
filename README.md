# KHA Research Lab: Knowledge-driven Healthcare AI Research Lab

Static website for the KHA Research Lab. Plain HTML/CSS/JS with no build step, hosted free on GitHub Pages.

## Structure

```
index.html          Home (hero, mission, research thrusts, news, selected papers)
research.html       Research approach + 4 thrusts
people.html         Lead, members, collaborators, alumni
publications.html   Searchable / filterable publication list
software.html       Code, models, datasets
news.html           Full news archive
join.html           Opportunities + how to apply
assets/css/style.css   Design system (colors in :root)
assets/js/data.js      ALL editable content (people, news, papers, software)
assets/js/main.js      Shared header/footer + renderers
assets/img/            Logo, photos
```

## Updating content

Most updates only touch `assets/js/data.js`:

- **New paper**: add an object to `publications` (set `featured: true` to show it on the home page).
- **News**: add an item to the top of `news`.
- **New member**: add to `members`; put a square photo in `assets/img/people/` and set `photo`.
- Contact links (email, GitHub, Scholar, ORCID, LinkedIn) are at the top of `data.js`.

Research-area text is in `research.html` and the home-page cards in `index.html`.

## Color palette

| Role | Hex |
|---|---|
| Crimson (primary, from the logo) | `#D81C34` |
| Crimson dark (hover) | `#9A1020` |
| Crimson soft (on black) | `#EA4A60` |
| Ink black | `#111214` |
| Body gray | `#3D4047` |
| Warm white (alt sections) | `#F7F6F4` |
| White | `#FFFFFF` |

## Deploy to GitHub Pages

1. GitHub organization: **KHAResearchLab** (https://github.com/KHAResearchLab).
2. In it, create a public repo named exactly `KHAResearchLab.github.io`.
3. Push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial KHA Research Lab website"
   git branch -M main
   git remote add origin https://github.com/KHAResearchLab/KHAResearchLab.github.io.git
   git push -u origin main
   ```
4. Repo → Settings → Pages → Source: *Deploy from a branch*, `main` / `root`.
5. The site goes live at `https://KHAResearchLab.github.io` within a minute or two.

Optional: buy a domain (e.g. `khalab.org`), add it under Settings → Pages → Custom domain, and enable HTTPS.

## Preview locally

Open `index.html` directly in a browser. No server is needed.

## Logo

The brand kit is in `assets/logo/png/`. Open `assets/logo/brand.html` to see every file, the favicon set and the palette. All PNGs have transparent backgrounds.

Each logo comes in these colour versions: `color` (light backgrounds), `white` and `ondark` (dark backgrounds), `black` (one-colour print).

| File | Use |
|---|---|
| `kha-mark-*-512w.png` | Mark only (icon) |
| `kha-lockup-horizontal-*-1600w.png` | Mark + full name, side by side (headers, slides) |
| `kha-lockup-horizontal-short-*-1600w.png` | Mark + short name, side by side |
| `kha-lockup-vertical-*-1200w.png` | Mark above full name (posters, title slides) |
| `kha-lockup-vertical-short-*-1200w.png` | Mark above short name |
| `kha-wordmark-*-800w.png` | Name only |
| `avatar-light-1024.png` / `avatar-dark-1024.png` | Profile pictures (GitHub org, social media) |
| `og-image-light-1200x630.png` / `og-image-dark-1200x630.png` | Link-preview images |

Files the site itself uses:
- `assets/img/logo-mark.png` (header) and `logo-mark-reverse.png` (footer)
- `assets/img/og-image.png` (link previews)
- `assets/favicon/` (browser tab icons, Apple/Android icons, web manifest)

The logo master is a 2048 px raster image. These files print well up to about 15 cm at 600 DPI. For anything larger, such as a banner or sign, redraw the logo as a vector first. The 600/900 DPI print files are kept outside this repo.

## Seeing your changes

GitHub Pages lets browsers cache files for up to 10 minutes. After pushing:
- Press **Ctrl+F5** (Windows) or **Cmd+Shift+R** (Mac) to force-reload, or wait about 10 minutes.
- The CSS/JS links in every page end in `?v=<number>`. Changing that number (same value in all 7 pages) makes every visitor's browser fetch the new files right away.
