# Spec Delta

## MODIFIED Requirements

### Requirement: Presentazione della foto
La foto del regalo SHALL essere mostrata intera e il più grande possibile entro lo spazio disponibile, mantenendo le proporzioni originali e senza deformazioni; nessun lato della foto MUST essere tagliato.

#### Scenario: Proporzioni preservate
- **WHEN** la scena di svelamento è visibile a qualunque dimensione di finestra
- **THEN** la foto non è deformata e tutti e quattro i bordi sono interi, senza alcuna fascia ritagliata

### Requirement: Accessibilità della foto
La foto SHALL avere un testo alternativo descrittivo che corrisponda al regalo effettivamente mostrato, e il pacco SHALL essere un controllo raggiungibile da tastiera con un'etichetta accessibile.

#### Scenario: Screen reader
- **WHEN** un lettore di schermo legge la pagina
- **THEN** annuncia il pacco come pulsante per aprire il regalo e, dopo lo svelamento, la descrizione della foto

#### Scenario: Testo alternativo coerente con la foto
- **WHEN** la foto del regalo viene sostituita
- **THEN** il testo alternativo descrive il contenuto della nuova foto e non quello della precedente
