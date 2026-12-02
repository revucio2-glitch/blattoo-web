# Blattoo (Web)

PDF lesen, bearbeiten und Scans erkennen - direkt im Browser. Alles bleibt auf dem Geraet, nichts wird hochgeladen.

## Nutzen

- Schnell: `blattoo.html` in einem aktuellen Browser oeffnen (eine einzelne Datei, laeuft komplett offline).
- Als App installierbar (PWA): die Dateien auf einen HTTPS-Server legen und `blattoo.html` aufrufen, dann im Browser "App installieren" waehlen. `manifest.webmanifest`, `sw.js` und die Icons (`icon-192.png`, `icon-512.png`) muessen neben `blattoo.html` liegen.

## Funktionen

PDF und Bilder oeffnen, Text / Markieren / Zeichnen / Rechteck / Abdecken, Unterschrift, Bilder einfuegen, vorhandenen Text und Bilder erkennen und aendern, OCR (Deutsch, Englisch, Arabisch), Seiten drehen/verschieben/loeschen, PDFs anhaengen, Rueckgaengig, Speichern, Teilen.

## Bauen

`npm i` und `bash build.sh`. OCR-Daten (`ocr/eng|deu|ara.traineddata` aus tessdata_fast, `ocr/arfont.ttf` z. B. Noto Naskh Arabic Regular) muessen vorliegen. Ergebnis: `dist/blattoo.html`.

## Grenzen

Inhalt wird abgedeckt und neu gesetzt, nicht im PDF umgeschrieben (kein echtes Schwaerzen). Ersatzschriften nur Standard-14. Keine Passwort-PDFs, keine Formularfelder.

Lizenzen: pdf.js (Apache-2.0), pdf-lib (MIT), tesseract.js und tesseract.js-core (Apache-2.0), tessdata_fast (Apache-2.0), Noto Naskh Arabic (OFL).
