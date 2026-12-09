# Tasks

## 1. Setup del progetto

- [x] 1.1 Creare lo scaffold Vite `react-ts` nella root del repo (mantenendo `README.md` e `input/`), rimuovere il boilerplate demo e verificare che `npm install` e `npm run dev` partano senza errori
- [x] 1.2 Impostare `base: '/christmas-gift/'` in `vite.config.ts` e verificare con `npm run build` che gli URL in `dist/index.html` inizino con `/christmas-gift/`
- [x] 1.3 Configurare il linter del template (oxlint, che nel template Vite attuale sostituisce ESLint) e verificare che `npm run lint` passi
- [x] 1.4 Copiare `input/gift_1.jpg` in `src/assets/gift.jpg` e verificare che venga emesso in `dist/assets/` dopo il build

## 2. Fondamenta del layout

- [x] 2.1 Definire palette (`--night`, `--gold`, `--burgundy`, `--snow`, `--pine`) e reset globale con `100vh`/`100dvh` e `overflow: hidden`; verificare nel browser che non ci sia scroll a 390x844 e 1366x768
- [x] 2.2 Aggiungere il font "Great Vibes" da Google Fonts con `display=swap` e fallback `cursive, serif`; verificare bloccando la richiesta del font in DevTools che il titolo resti visibile
- [x] 2.3 Implementare la macchina a stati `closed -> opening -> revealed` nel componente principale, ignorando attivazioni fuori da `closed`; verificare con click ripetuti che lo stato avanzi una sola volta

## 3. Fondale animato

- [x] 3.1 Implementare il cielo notturno con gradiente e stelle scintillanti; verificare visivamente a 390x844 e 1920x1080
- [x] 3.2 Implementare la neve (fiocchi deterministici, meno fiocchi su schermi piccoli, solo `transform`); verificare fluidità in DevTools Performance con throttling CPU 4x
- [x] 3.3 Aggiungere il decoro di neve al suolo nella fascia inferiore; verificare che non causi scroll a 360x640

## 4. Scena del pacco e apertura

- [x] 4.1 Disegnare il pacco SVG (corpo bordeaux, nastro e fiocco oro, coperchio in gruppo separato) con oscillazione leggera e invito "tocca per aprire"; verificare che la foto non sia visibile in stato `closed`
- [x] 4.2 Rendere il pacco un `<button aria-label="Apri il regalo">` attivabile con click, tocco, Invio e Spazio; verificare l'apertura da tastiera con Tab + Invio
- [x] 4.3 Implementare l'animazione di apertura (coperchio che salta, ~24 scintille dorate, dissolvenza del pacco) con passaggio a `revealed` su `animationend` più timeout di sicurezza; verificare che lo svelamento compaia sempre entro ~2 s

## 5. Scena di svelamento

- [x] 5.1 Implementare la griglia a tre fasce (titolo+lucine / foto / suolo) con dimensioni `clamp()`; verificare senza scroll a 360x640, 390x844, 844x390, 1366x768, 1920x1080
- [x] 5.2 Implementare il titolo "Merry Christmas" in oro con glow e il filo di lucine SVG con scintillio sfalsato; verificare che nessun altro testo sia visibile dopo lo svelamento
- [x] 5.3 Implementare la cornice dorata con la foto (box `aspect-ratio` ~1168/750, `object-fit: cover`, `object-position: top`) e `alt` descrittivo; verificare sulle viewport del 5.1 che lati interi, nessuna deformazione e taglio solo in basso
- [x] 5.4 Aggiungere rametti di pino e bacche SVG agli angoli della cornice; verificare che non coprano il soggetto della foto
- [x] 5.5 Spostare il focus sulla scena svelata al reveal; verificare con uno screen reader (o l'albero di accessibilità in DevTools) l'annuncio di pulsante e descrizione della foto

## 6. Movimento ridotto

- [x] 6.1 Con `prefers-reduced-motion: reduce` disattivare neve, oscillazione, twinkle e scintille e rendere l'apertura una dissolvenza; verificare emulando la preferenza in DevTools

## 7. Deploy su GitHub Pages

- [x] 7.1 Creare `.github/workflows/deploy.yml` (checkout, setup-node LTS, `npm ci`, `npm run lint`, `npm run build`, upload-pages-artifact di `dist`, deploy-pages) su push a `main` e `workflow_dispatch`; verificare la sintassi con `npx --yes action-validator` o rileggendo contro la documentazione ufficiale
- [x] 7.2 Aggiornare `README.md` con comandi di sviluppo e il passo manuale "Settings → Pages → Source: GitHub Actions"; verificare che i comandi documentati funzionino come scritti

## 8. Verifica d'insieme

- [x] 8.1 Eseguire `npm run lint` e `npm run build` senza errori, poi `npm run preview` e verificare su `http://localhost:4173/christmas-gift/` che foto, font e stili si carichino e l'intero flusso pacco → svelamento funzioni
- [x] 8.2 Verificare l'assenza di scroll e la resa visiva in tutte le fasi sulle viewport 360x640, 390x844, 844x390, 1366x768, 1920x1080 (screenshot di controllo)

## Workflow follow-up

- Dopo il primo push su `main`, verificare che il workflow di deploy termini con successo e che il sito risponda su `https://<utente>.github.io/christmas-gift/`.
- Archiviare la change dopo la verifica del deploy.
