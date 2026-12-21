# Tasks

## 1. Sostituzione della foto

- [x] 1.1 Copiare `git_1.jpeg` sopra `src/assets/gift.jpg` (stesso percorso, import invariato) e verificare con `file src/assets/gift.jpg` che risulti JPEG 1152x862
- [x] 1.2 Rimuovere `git_1.jpeg` dalla radice del repository e verificare con `git status` che non compaia più come file non tracciato
- [x] 1.3 Aggiornare la riga del README sull'origine della foto (togliere il riferimento a `input/gift_1.jpg`, cartella non più esistente) e verificare che il README non citi più `input/`

## 2. Presentazione intera e accessibilità

- [x] 2.1 In `src/index.css` impostare `--ratio` di `.frame` e `aspect-ratio` di `.frame__photo` sul rapporto della foto intera (1152 / 862, commento aggiornato) e verificare in `npm run dev` che nella scena di svelamento la foto sia intera, senza bande né tagli su alcun lato, sia in verticale sia in orizzontale
- [x] 2.2 In `src/components/PhotoFrame.tsx` impostare l'`alt` a "Il regalo: la lavapavimenti Tineco Floor One S7 e una caraffa in acciaio, incartati con un fiocco rosso" e verificare con gli strumenti di accessibilità del browser che il nome accessibile dell'immagine sia il nuovo testo
- [x] 2.3 Verificare che la pagina resti senza scroll in ogni fase con la cornice più alta (finestra desktop, mobile verticale e orizzontale negli strumenti di sviluppo)

## 3. Verifica di integrazione

- [x] 3.1 Eseguire `npm run lint` e `npm run build` senza errori e verificare che in `dist/assets/` ci sia la nuova foto con hash aggiornato
- [x] 3.2 Con `npm run preview` aprire `http://localhost:4173/christmas-gift/`, aprire il pacco e verificare che la nuova foto si carichi correttamente sotto il base path

## Workflow follow-up

- Prima dell'archiviazione, confermare che il workflow di deploy su GitHub Pages builda correttamente dopo il push su `main`.
- Archiviare la change per applicare la delta spec a `openspec/specs/greeting-page/spec.md`.
