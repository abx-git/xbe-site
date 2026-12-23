# Durchführung

## Inkrementelles Vorgehen

Migration in kleinen, überprüfbaren Schritten statt Big-Bang.

```mermaid
sequenceDiagram
  participant Alt as Bestand
  participant Sync as Synchronisation
  participant Neu as Zielsystem
  Alt->>Sync: Änderungen
  Sync->>Neu: Replikation / Adapter
  Neu-->>Alt: Rückmeldung / Cutover-Vorbereitung
```

## Qualitätssicherung

Platzhalter für Teststufen, Paritätsprüfungen und Freigaben pro Welle.

## Rollback

Kurz beschreiben, unter welchen Bedingungen ein Schritt zurückgenommen wird.