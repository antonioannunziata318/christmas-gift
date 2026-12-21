# Proposal

## Why

Il regalo da svelare è cambiato: la pagina mostra ancora la foto del piano di lavoro in acciaio della cucina, mentre il nuovo regalo è la lavapavimenti Tineco Floor One S7 con una caraffa in acciaio, fotografati in studio su sfondo bordeaux (`git_1.jpeg`, 1152x862). La pagina deve mostrare la nuova foto prima di essere consegnata a Natale.

## What Changes

- La foto del regalo viene sostituita con la nuova immagine (`git_1.jpeg`).
- La foto viene mostrata **intera**, senza il ritaglio del ~15% inferiore: il ritaglio serviva a nascondere elementi di disturbo nella vecchia foto, mentre la nuova è uno scatto da studio pulito in cui il bagliore in basso fa da appoggio al pacco.
- Le proporzioni della cornice seguono la nuova foto (circa 4:3, 1152/862) invece del vecchio rapporto ritagliato (1168/750).
- Il testo alternativo descrive il nuovo regalo: "Il regalo: la lavapavimenti Tineco Floor One S7 e una caraffa in acciaio, incartati con un fiocco rosso".
- Il README viene aggiornato per non citare più la vecchia origine `input/gift_1.jpg`, e il file `git_1.jpeg` non resta nella radice del repository.

### Fuori ambito

- Nessuna modifica a scena, animazioni, pacco, scritta "Merry Christmas", lucine o cornice decorativa (oltre alle proporzioni).
- Nessuna elaborazione grafica della foto (ritocchi, compressione, formati alternativi come WebP).
- Nessun cambiamento a deploy, base path o QR code.

La modifica non richiede backend, segreti né runtime non statico: resta un asset nel bundle statico servito da GitHub Pages.

## Capabilities

### New Capabilities

Nessuna.

### Modified Capabilities

- `greeting-page`: il requisito "Presentazione della foto" non prevede più il ritaglio inferiore (la foto è mostrata intera); il requisito "Accessibilità della foto" precisa che il testo alternativo descrive il regalo effettivamente mostrato.

## Impact

- `src/assets/gift.jpg`: sostituito dal contenuto di `git_1.jpeg` (stesso percorso, nessun cambio all'import).
- `src/components/PhotoFrame.tsx`: testo `alt`.
- `src/index.css`: `--ratio` di `.frame` e `aspect-ratio` di `.frame__photo`.
- `README.md`: riferimento all'origine della foto.
- `git_1.jpeg` nella radice: rimosso dopo la copia.
