# Design

## Context

Repository vuoto (solo `README.md` e `input/gift_1.jpg`, JPEG 1168x876, 4:3 orizzontale). Requisiti in `specs/greeting-page/spec.md`, motivazione in `proposal.md`. Vincoli di hosting: GitHub Pages, sito statico servito da `/christmas-gift/`.

Il punto critico è il vincolo "schermata unica": la foto è orizzontale mentre il caso d'uso principale (mobile) è verticale, e l'altezza visibile cambia con la barra del browser.

## Goals / Non-Goals

**Goals:**
- Layout fluido unico che si adatta da 360x640 a 1920x1080+ senza breakpoint fragili.
- Animazioni fluide su smartphone di fascia media (solo `transform`/`opacity`).
- Bundle piccolo: nessuna libreria di animazione o di grafica.

**Non-Goals:**
- Supporto a browser legacy (IE, Safari < 15.4).
- Test end-to-end automatizzati: la verifica visiva è manuale su viewport campione.

## Decisions

### 1. Vite + React + TypeScript, nessuna libreria UI/animazione
Scaffold `create-vite` template `react-ts`. Animazioni con CSS keyframes/transitions; React gestisce solo lo stato `closed -> opening -> revealed`.
- *Alternative*: framer-motion (≈ 40 KB, superfluo per 3 animazioni); Canvas/three.js (sproporzionato).

### 2. Base path e asset
`vite.config.ts` con `base: '/christmas-gift/'`. La foto è copiata in `src/assets/gift.jpg` e importata via `import gift from './assets/gift.jpg'`, così Vite genera l'URL con base e hash corretti. Nessun link assoluto `/...` nel codice. Nessun routing: lo stato è interno al componente.

### 3. Layout a schermata unica
- Contenitore radice `height: 100dvh` (fallback `100vh`), `overflow: hidden` su `html, body, #root`.
- Griglia verticale a tre fasce: `grid-template-rows: auto 1fr auto` (titolo+lucine / foto / decoro a terra). Elementi dimensionati con `clamp()` su `vmin`/`dvh`.
- Foto: dentro la fascia `1fr` un box con `aspect-ratio` 1168/750 (4:3 meno ~15% in basso, dove compaiono straccio e busta), `max-width: 100%; max-height: 100%`; l'`<img>` usa `object-fit: cover; object-position: top` così il taglio avviene solo in basso e i lati restano interi.
- *Alternativa*: breakpoint per orientamento → più casi da mantenere; il layout fluido copre entrambi.

### 4. Grafica in SVG inline + CSS
- **Cielo/stelle**: gradiente radiale blu notte + stelle come `box-shadow` multipli generati una volta, con twinkle via opacity.
- **Neve**: ~40-60 fiocchi `<span>` posizionati con valori pseudo-casuali deterministici (seed fisso), animazione `translateY` + leggero `translateX`; numero ridotto su schermi piccoli.
- **Pacco**: componente SVG (corpo, coperchio, nastro, fiocco) con coperchio in un `<g>` separato per l'animazione.
- **Scintille**: ~24 particelle dorate che partono dal centro con direzioni precalcolate (CSS custom properties `--dx/--dy`).
- **Cornice**: bordo oro con gradiente lineare (effetto metallico) + SVG di rametti di pino e bacche agli angoli.
- **Lucine**: SVG con filo curvo e lampadine colorate con animazione di glow sfalsata.
- Palette in custom properties su `:root`: `--night`, `--gold`, `--burgundy`, `--snow`, `--pine`.

### 5. Font
Google Fonts "Great Vibes" (script) per il titolo, caricato con `<link>` in `index.html` e `display=swap`; fallback `cursive, serif`. Testo dell'invito in font di sistema.

### 6. Macchina a stati e accessibilità
`closed` → (click/Enter/Space) → `opening` → (fine animazione, `animationend` o timeout di sicurezza ~1.6 s) → `revealed`. Il pacco è un `<button aria-label="Apri il regalo">`; transizioni ignorate se lo stato non è `closed`. Con `prefers-reduced-motion: reduce` neve/twinkle/scintille sono disattivati e `opening` dura una breve dissolvenza. La foto ha `alt` descrittivo; al reveal il focus si sposta sulla scena svelata.

### 7. Deploy
Workflow `.github/workflows/deploy.yml` con `actions/checkout`, `actions/setup-node` (Node LTS), `npm ci`, `npm run build`, `actions/upload-pages-artifact` (cartella `dist`) e `actions/deploy-pages`, su push a `main` e `workflow_dispatch`. Pages configurato con sorgente "GitHub Actions" (passo manuale una tantum).

## Risks / Trade-offs

- [Qualità estetica dei decori disegnati a mano in SVG] → iterare visivamente con screenshot su più viewport prima di chiudere; i decori sono componenti isolati, facili da sostituire con asset illustrati in seguito.
- [Viewport molto bassi, es. mobile orizzontale 640x360] → dimensioni con `clamp()` e fascia foto `1fr` che si restringe per prima; titolo e decori hanno minimi contenuti.
- [Performance della neve su dispositivi lenti] → solo `transform`, numero di fiocchi ridotto su schermi piccoli, `will-change` limitato.
- [`dvh` non supportato su browser vecchi] → fallback `100vh` dichiarato prima.
- [Foto ~170 KB] → accettabile; eventualmente ricompressa in build, nessuna dipendenza aggiuntiva necessaria.

## Migration Plan

1. Merge su `main` → il workflow pubblica su Pages.
2. Abilitare Pages (Settings → Pages → Source: GitHub Actions) se non già fatto.
3. Rollback: revert del commit su `main`, il workflow ripubblica la versione precedente.
