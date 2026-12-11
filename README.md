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
| Crimson (primary) | `#C8102E` |
| Crimson dark (hover) | `#9B0D23` |
| Crimson soft (on black) | `#E8495F` |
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

Files are in `assets/logo/`. Open `assets/logo/brand.html` to see them all together.

| File | Use |
|---|---|
| `khalab-mark.svg` / `png/khalab-mark-300dpi.png` (2400×2400) | Icon on light backgrounds |
| `khalab-mark-reverse.svg` / `png/khalab-mark-reverse-300dpi.png` | Icon on dark backgrounds |
| `png/khalab-logo-horizontal-300dpi.png` (4068×816) | Full logo, transparent, for light backgrounds |
| `png/khalab-logo-horizontal-reverse-300dpi.png` | Full logo, transparent, for dark backgrounds |
| `png/khalab-logo-horizontal-white-bg-300dpi.png` / `-black-bg-` | Full logo on a solid background (slides, posters) |

Concept: the four arms of a medical cross are four data modalities (imaging, genomics, clinical records, physiological signals). They meet at a red knowledge-graph / AI hub, which stands for knowledge-driven multimodal AI for healthcare.

The SVG lockups use the Inter font. On machines without Inter, use the PNGs.

## Seeing your changes

GitHub Pages lets browsers cache files for up to 10 minutes. After pushing:
- Press **Ctrl+F5** (Windows) or **Cmd+Shift+R** (Mac) to force-reload, or wait about 10 minutes.
- The CSS/JS links in every page end in `?v=<number>`. Changing that number (same value in all 7 pages) makes every visitor's browser fetch the new files right away.
