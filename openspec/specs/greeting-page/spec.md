# greeting-page Specification

## Purpose

Pagina di auguri di Natale che svela un regalo: una scena natalizia con un pacco da aprire che, una volta aperto, mostra la foto del regalo incorniciata e la scritta "Merry Christmas".

## Requirements

### Requirement: Schermata unica senza scroll
La pagina SHALL occupare esattamente l'area visibile del browser, senza scroll verticale né orizzontale, in ogni fase (pacco chiuso, animazione, svelamento), su desktop e mobile, in orientamento verticale e orizzontale.

#### Scenario: Mobile verticale
- **WHEN** la pagina è aperta su uno smartphone in verticale (es. 390x844 e 360x640)
- **THEN** tutti gli elementi sono visibili per intero e la pagina non scrolla

#### Scenario: Barra degli indirizzi mobile
- **WHEN** su mobile la barra degli indirizzi del browser compare o scompare
- **THEN** il layout si adatta all'altezza visibile senza introdurre scroll né tagliare contenuti

#### Scenario: Desktop e mobile orizzontale
- **WHEN** la pagina è aperta su desktop (es. 1920x1080, 1366x768) o su smartphone in orizzontale
- **THEN** tutti gli elementi sono visibili per intero e la pagina non scrolla

#### Scenario: Ridimensionamento finestra
- **WHEN** l'utente ridimensiona la finestra o ruota il dispositivo
- **THEN** il layout si ricalcola mantenendo tutto visibile senza scroll

### Requirement: Scena iniziale con pacco regalo
All'apertura la pagina SHALL mostrare un cielo notturno stellato con neve che cade, un pacco regalo bordeaux con fiocco oro animato al centro e un invito testuale ad aprirlo ("tocca per aprire"). La foto del regalo MUST NOT essere visibile in questa fase.

#### Scenario: Primo caricamento
- **WHEN** l'utente apre la pagina
- **THEN** vede il pacco chiuso con l'invito ad aprirlo e la foto non è visibile

### Requirement: Apertura del pacco
Il pacco SHALL aprirsi con un'animazione (coperchio che salta, pioggia di scintille dorate, dissolvenza del pacco) quando l'utente lo attiva tramite tocco, click o tastiera. L'apertura MUST avvenire una sola volta.

#### Scenario: Apertura con tocco o click
- **WHEN** l'utente tocca o clicca il pacco
- **THEN** parte l'animazione di apertura e al termine viene mostrata la scena di svelamento

#### Scenario: Apertura da tastiera
- **WHEN** il pacco ha il focus e l'utente preme Invio o Spazio
- **THEN** il pacco si apre come con il tocco

#### Scenario: Attivazioni ripetute
- **WHEN** l'utente tocca più volte durante o dopo l'animazione
- **THEN** l'animazione non riparte e lo svelamento resta visibile

### Requirement: Scena di svelamento
Dopo l'apertura la pagina SHALL mostrare in alto la scritta "Merry Christmas" in oro con carattere corsivo elegante e un filo di lucine scintillanti; al centro la foto del regalo dentro una cornice dorata decorata con rametti di pino e bacche. Neve e stelle MUST continuare in sottofondo. Non SHALL essere presente altro testo.

#### Scenario: Contenuto dello svelamento
- **WHEN** l'animazione di apertura è terminata
- **THEN** sono visibili la scritta "Merry Christmas", le lucine, la cornice decorata con la foto e il fondale innevato, e nessun altro testo

### Requirement: Presentazione della foto
La foto del regalo SHALL essere mostrata intera e il più grande possibile entro lo spazio disponibile, mantenendo le proporzioni originali e senza deformazioni; nessun lato della foto MUST essere tagliato.

#### Scenario: Proporzioni preservate
- **WHEN** la scena di svelamento è visibile a qualunque dimensione di finestra
- **THEN** la foto non è deformata e tutti e quattro i bordi sono interi, senza alcuna fascia ritagliata

### Requirement: Riduzione del movimento
Quando il sistema dell'utente richiede movimento ridotto, la pagina SHALL disattivare o ridurre fortemente le animazioni continue (neve, oscillazione, scintillio) e SHALL rendere l'apertura una semplice dissolvenza.

#### Scenario: Preferenza movimento ridotto attiva
- **WHEN** il dispositivo ha attiva l'impostazione "riduci movimento"
- **THEN** non c'è neve in movimento né scintille e l'apertura mostra lo svelamento con una dissolvenza

### Requirement: Accessibilità della foto
La foto SHALL avere un testo alternativo descrittivo che corrisponda al regalo effettivamente mostrato, e il pacco SHALL essere un controllo raggiungibile da tastiera con un'etichetta accessibile.

#### Scenario: Screen reader
- **WHEN** un lettore di schermo legge la pagina
- **THEN** annuncia il pacco come pulsante per aprire il regalo e, dopo lo svelamento, la descrizione della foto

#### Scenario: Testo alternativo coerente con la foto
- **WHEN** la foto del regalo viene sostituita
- **THEN** il testo alternativo descrive il contenuto della nuova foto e non quello della precedente

### Requirement: Funzionamento come sito statico
La pagina SHALL funzionare interamente come sito statico pubblicato su GitHub Pages sotto il percorso `/christmas-gift/`, senza richieste a servizi esterni oltre al caricamento del font, e SHALL restare leggibile anche se il font esterno non si carica.

#### Scenario: Pubblicazione su GitHub Pages
- **WHEN** la pagina è aperta da `https://<utente>.github.io/christmas-gift/`
- **THEN** tutti gli asset (script, stili, foto) si caricano correttamente e la pagina funziona

#### Scenario: Font non disponibile
- **WHEN** il font esterno non si carica
- **THEN** la scritta "Merry Christmas" è comunque visibile con un font di riserva
