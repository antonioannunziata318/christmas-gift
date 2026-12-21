# christmas-gift

Pagina statica di auguri di Natale: un pacco regalo da aprire che svela la foto del regalo in una cornice natalizia. React + Vite + TypeScript, pubblicata su GitHub Pages.

## Sviluppo

```bash
npm install
npm run dev       # server di sviluppo: http://localhost:5173/christmas-gift/
npm run lint      # oxlint
npm run build     # type-check + build in dist/
npm run preview   # serve dist/: http://localhost:4173/christmas-gift/
```

La foto mostrata è `src/assets/gift.jpg`, visualizzata intera (senza ritagli) nella cornice.

## Deploy

Ogni push su `main` esegue `.github/workflows/deploy.yml`, che builda il sito e lo pubblica su GitHub Pages all'indirizzo `https://<utente>.github.io/christmas-gift/`.

Passo manuale una tantum: su GitHub, **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Se il repository viene rinominato, aggiornare `base` in `vite.config.ts`.
