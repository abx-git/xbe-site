# Legacy-Migration

Willkommen zur Dokumentation des Legacy-Migrationsverfahrens.

Dieses Buch beschreibt Schritte, häufige Fragen und Begriffe für die kontrollierte Migration bestehender Systeme. Der Ordner ist als **Obsidian-Vault** nutzbar: alle Kapitel liegen als reguläre Markdown-Dateien (`.md`) vor.

## Zielbild

```mermaid
flowchart LR
  A[Bestandssystem] --> B[Analyse]
  B --> C[Zielarchitektur]
  C --> D[Inkrementelle Migration]
  D --> E[Betrieb im Ziel]
```

## Navigation

- **Presentation (English, B2)** — `presentation/`: two-slide concept (ruleset baseline → KNLOBI XML specification) plus validation log
- **Verfahren** — Phasen und Arbeitsschritte unter `verfahren/`
- **FAQ** — Antworten auf wiederkehrende Fragen
- **Glossar** — zentrale Begriffe

Eine PDF-Version wird beim Build mit erzeugt ([`Legacy-Migration.pdf`](Legacy-Migration.pdf)).

## Literatur

Beispielzitat aus der Bibliografie: siehe [@knuth1984].