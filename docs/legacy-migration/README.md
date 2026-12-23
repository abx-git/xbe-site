# Legacy-Migration (Quarto-Buch)

Quarto-**book**-Projekt mit ausschließlich `.md`-Dateien (Obsidian-Vault-fähig).

## Voraussetzungen

- [Quarto](https://quarto.org/docs/get-started/) (inkl. Typst-Unterstützung für PDF)
- Optional: Obsidian mit diesem Ordner als Vault

## Lokal bauen

```bash
cd docs/legacy-migration
bash scripts/render-with-mermaid.sh
```

Ausgabe:

- HTML → `public/legacy-migration/` (wird von Astro nach `dist/` kopiert)
- PDF → `public/legacy-migration/Legacy-Migration.pdf`

Anschließend im Repository-Root:

```bash
npm run dev
# https://localhost:4321/legacy-migration/
```

## CI

GitHub Actions führt `quarto render` vor `npm run build` aus (siehe `.github/workflows/deploy.yml`).

## Regeln für Beiträge

Siehe `.cursor/rules/quarto-migration.mdc`.