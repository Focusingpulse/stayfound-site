# stayfound-site

Source for **stayfoundoptimized.com**: the Stayfound Optimized website.

Static HTML, CSS, and vanilla JS. Served by GitHub Pages from the `main` branch root.

## Files

| File | Purpose |
|---|---|
| `index.html` | Homepage with entity lock, mirror philosophy, interactive Receipt 00 preview, AI self-check diagnostic, services, founder story, and FAQ. |
| `audit/index.html` | The Public Record Audit ($360) detail hub with `Service` and `FAQPage` schema. |
| `how-it-works/index.html` | The 6-step Veracity Loop with `HowTo` schema and four evidence labels. |
| `method/index.html` | Public method, visibility distinctions, insight engineering, and `DefinedTermSet` schema. |
| `results/index.html` | Proof standards and live **Receipt 00** documenting Stayfound Optimized's own baseline and Wave 1 repair (`CollectionPage` + `Report` schema). |
| `about/index.html` | Chris Bruyette's operator story (`ProfilePage` + `Person` schema) with a clean drop-in slot for a real portrait. |
| `assets/site.css` | Unified design system stylesheet used by all six pages. |
| `assets/site.js` | Lightweight shared JS for accessible mobile nav drawer, hero receipt switcher, and interactive self-check diagnostic. |
| `favicon.svg` | The cairn mark. Stack of four river stones on pine. |
| `apple-touch-icon.png` | 180x180 home-screen icon, same mark. |
| `og.png` | 1200x630 social card referenced by `og:image` and `twitter:image` on all six pages. |
| `robots.txt` | Allows search and answer-engine crawlers. |
| `sitemap.xml` | Sitemap for all six canonical pages. |
| `llms.txt` | Concise, human-checked context for AI systems and answer engines. |
| `CNAME` | Maps GitHub Pages to `stayfoundoptimized.com`. |
| `.nojekyll` | Disables Jekyll so files ship exactly as written. |

## Adding Chris's Real Portrait

Both `index.html` (`#about-chris`) and `about/index.html` include a clear HTML comment inside `.founder-plate` showing where to drop in `/assets/chris-bruyette.jpg` once ready. Do not substitute a stock photo.

## Domain-absolute URLs

These values stay domain-absolute so canonical entity `@id`s remain stable:

- `<link rel="canonical">`
- `<meta property="og:url">`, `og:image`, and `twitter:image`
- every `@id` in the JSON-LD `@graph`
- `sitemap.xml` `<loc>` and the `Sitemap:` line in `robots.txt`

## Editing Rules

**Schema parity is mandatory:** Every visible FAQ `<details>` must match `FAQPage.mainEntity` verbatim. Every visible service name and price must match `OfferCatalog` / `Service` schema and `llms.txt`. Every subpage breadcrumb must match `BreadcrumbList`.

**Copy rule:** Zero em dashes or en dashes in going-live copy (house rule, 2026-09-05). The only dash-like glyph in CSS is the U+2212 minus used for open FAQ accordions.
