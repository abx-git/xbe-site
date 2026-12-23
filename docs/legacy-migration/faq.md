# FAQ

## Warum reguläre Markdown-Dateien statt Quarto-Quarto (`.qmd`)?

Damit der Ordner unverändert als Obsidian-Vault geöffnet werden kann. Die Konfiguration liegt zentral in `_quarto.yml`.

## Wo liegt die veröffentlichte Version?

Nach dem Build unter [`https://www.x-be.de/legacy-migration/`](https://www.x-be.de/legacy-migration/) als Teil der X-BE-Website.

## Wie füge ich ein neues Kapitel hinzu?

1. Neue `.md`-Datei anlegen (z. B. unter `verfahren/`)
2. Eintrag in `_quarto.yml` unter `book.chapters` ergänzen
3. `quarto render` im Projektordner ausführen

## Muss LaTeX installiert sein?

Nein. Das PDF wird über **Typst** erzeugt, konfiguriert in `_quarto.yml`.