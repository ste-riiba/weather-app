# Meteo AI

Piccola web app meteo realizzata per riprendere confidenza con JavaScript, DOM manipulation e chiamate HTTP tramite Fetch API.

L'app permette di cercare una citta, recuperare le coordinate tramite Open-Meteo Geocoding API e mostrare le condizioni meteo correnti usando `wttr.in`. In base ai dati ricevuti, genera anche un consiglio pratico con una semplice logica JavaScript.

## Funzionalita

- Ricerca meteo per nome della citta
- Recupero automatico di temperatura, percepita, umidita, vento e pioggia
- Messaggi di stato per caricamento, errori e risultati
- Suggerimento intelligente basato sulle condizioni meteo
- Layout responsive per desktop e mobile

## Tecnologie usate

- HTML
- CSS
- JavaScript vanilla
- Fetch API
- [Open-Meteo Geocoding API](https://open-meteo.com/)
- [wttr.in](https://wttr.in/)

## Come avviare il progetto

Non serve installare dipendenze.

1. Clona o scarica il progetto.
2. Apri `index.html` nel browser.
3. Cerca una citta, ad esempio `Roma`, `Milano` o `Napoli`.

In alternativa, puoi avviarlo con un piccolo server locale, ad esempio:

```bash
npx serve .
```

## Struttura del progetto

```text
.
|-- index.html
|-- style.css
|-- app.js
`-- README.md
```

## Note

Il progetto non usa un vero modello di intelligenza artificiale: il consiglio mostrato e' generato da condizioni `if` in JavaScript, in base a temperatura, pioggia, vento e codice meteo.

## Possibili miglioramenti

- Aggiungere icone meteo
- Mostrare una previsione dei prossimi giorni
- Salvare le ultime citta cercate
- Gestire meglio casi con piu' citta dallo stesso nome
- Integrare un vero servizio AI per generare consigli piu' naturali
