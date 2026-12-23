# X-BE

Public lab for experiments in AI-assisted software development — concepts, specs, demos, and notes.

**Stack:** Astro 7 · Tailwind CSS 4 · TypeScript · static export

**Live:** https://www.x-be.de

**Kiva** (separate PWA): [github.com/abx-git/kiva](https://github.com/abx-git/kiva) — not developed in this repository.

## Development

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # output: dist/
npm run preview
```

## Structure

```text
src/
  content/     # site, concepts, compose, examples, notes
  components/  # layout chrome, embeds, legal
  pages/       # routes
room-studio/   # 3D room + image placement SPA (build → public/room-studio/)
vault/         # encrypted local vault SPA (build → public/vault/)
docs/legacy-migration/  # Quarto book (.md, Obsidian vault) → public/legacy-migration/
public/        # favicon, robots.txt, CNAME; SPAs built into public/*/ before site build
```

**Room Studio** (local dev):

```bash
cd room-studio && npm install && npm run dev   # http://localhost:5173/room-studio/
# Or build into the Astro site: cd room-studio && npm run build && cd .. && npm run dev
```

## Content

| What | Where |
|---|---|
| Site config, about, legal | `src/content/site.ts` |
| Concepts (E2, AGM, …) | `src/content/concepts.ts` |
| Optional compose flow | `src/content/compose.ts` |
| Examples | `src/content/examples.ts` |
| Notes | `src/content/notes.ts` |

New concept: add an entry to `concepts.ts` — `/concepts/[slug]` is generated automatically.
