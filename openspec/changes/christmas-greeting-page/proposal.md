# Proposal

## Why

Serve una pagina web di auguri di Natale da regalare alla propria moglie: deve svelare in modo emozionante il regalo (il nuovo piano di lavoro in acciaio della cucina, foto in `input/gift_1.jpg`) dentro una scena natalizia curata. Il repository è vuoto, quindi questa change crea anche l'impianto del progetto e la pubblicazione su GitHub Pages.

## What Changes

- Nuovo progetto React + Vite + TypeScript configurato per GitHub Pages (base path `/christmas-gift/`) con deploy automatico via GitHub Actions su push a `main`.
- Pagina singola a schermo intero, senza scroll, su desktop e mobile.
- **Scena 1 – pacco regalo**: cielo notturno stellato, neve che cade, pacco regalo bordeaux con fiocco oro che oscilla, invito "tocca per aprire".
- **Apertura**: al tocco/click/tastiera il coperchio salta, esplode una pioggia di scintille dorate e il pacco si dissolve.
- **Scena 2 – svelamento**: scritta "Merry Christmas" in oro con font script, filo di lucine scintillanti, foto del regalo dentro una cornice dorata con rametti di pino e bacche; la parte inferiore della foto (~15%) è ritagliata per nascondere elementi di disturbo.
- Palette "notte innevata romantica": blu notte, oro caldo, bordeaux, bianco neve.
- Decori realizzati in SVG/CSS, senza immagini esterne.

### Fuori scope

- Musica o audio di qualsiasi tipo.
- Dedica o testo aggiuntivo oltre a "Merry Christmas" e all'invito ad aprire.
- Più pagine, routing, personalizzazione via URL, multilingua.
- Backend, analytics, tracciamento: nulla richiede runtime non statico, segreti o server (compatibile con GitHub Pages).
- Dominio personalizzato.

## Capabilities

### New Capabilities

- `greeting-page`: la pagina di auguri — layout a schermata unica, scena del pacco, animazione di apertura, scena di svelamento con foto incorniciata e decori.

### Modified Capabilities

(nessuna)

## Impact

- Nuovi file: configurazione Vite/TypeScript/ESLint, sorgenti React in `src/`, workflow `.github/workflows/deploy.yml`.
- La foto viene spostata/copiata da `input/` negli asset del bundle.
- Dipendenze: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `typescript`, ESLint; un font da Google Fonts.
- Richiede di abilitare GitHub Pages con sorgente "GitHub Actions" nelle impostazioni del repository.
