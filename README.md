## Demo online

Prova BoardGame Compare:
[Visita la demo](https://boardgame-compare-frontend.vercel.app/)

# BoardGame Compare

Una Single Page Application sviluppata con React e JavaScript per esplorare e confrontare giochi da tavolo, consultare le loro caratteristiche e salvare i propri preferiti.

L'applicazione è stata realizzata come progetto finale del percorso Full Stack Web Development di Boolean Careers, con specializzazione Frontend.

## Funzionalità

- Catalogo giochi: visualizzazione dei giochi disponibili.
- Ricerca: ricerca dei giochi tramite titolo.
- Filtri: selezione dei giochi in base alla categoria.
- Ordinamento: ordinamento alfabetico per titolo o categoria, in ordine crescente o decrescente.
- Pagina di dettaglio: visualizzazione delle caratteristiche di ogni gioco, tra cui descrizione, numero di giocatori, durata, età consigliata, complessità, prezzo e anno di pubblicazione.
- Comparatore: confronto affiancato di due giochi per valutarne le differenze.
- Preferiti: possibilità di aggiungere e rimuovere giochi dai preferiti, consultabili in una sezione dedicata.
- Persistenza: salvataggio dei preferiti in localStorage, per mantenerli anche dopo il refresh della pagina.
- Design responsive: interfaccia adattabile a diverse dimensioni dello schermo.

## Tecnologie utilizzate

- React
- JavaScript
- Vite
- React Router DOM
- CSS Modules
- Context API
- Custom Hooks
- Fetch API
- Promise.All
- localStorage

## Modalità demo – Dati locali

La versione pubblica dell'applicazione utilizza un array locale contenente i dati completi dei giochi, definito in:

src/data/games.js

I Custom Hooks useGames e useGameId permettono rispettivamente di recuperare l'intero catalogo e di selezionare un singolo gioco in base al suo ID.

Questa soluzione rende la demo indipendente dal backend e consente di pubblicare il frontend senza dover mantenere attivo un server API.

## Modalità API – Integrazione con il backend

Durante lo sviluppo è stata realizzata anche l'integrazione con il backend fornito per l'esercitazione Boolean.

Le richieste HTTP vengono gestite attraverso la Fetch API e le funzioni definite in src/services/gamesService.js.

Per recuperare i dati del catalogo è stato utilizzato Promise.all, che permette di eseguire contemporaneamente più richieste per ottenere i dettagli dei singoli giochi a partire dalla lista iniziale.

I Custom Hooks dedicati alla modalità API sono conservati separatamente:

- useGamesApi.js

- useGameIdApi.js

Questa organizzazione permette di mantenere separata la logica di recupero dei dati dalla versione demo e di conservare il lavoro svolto sull'integrazione con le API.

## Struttura del progetto

Il frontend è organizzato in componenti riutilizzabili, pagine, hook personalizzati e un context per la gestione dei preferiti.

src/components/: componenti riutilizzabili dell'interfaccia.

src/pages/: pagine principali dell'applicazione.

src/hooks/: hook personalizzati per il recupero dei dati.

src/contexts/: gestione dello stato condiviso.

src/layouts/: layout principale dell'applicazione.

src/data/gameImages.js: associazione tra gli ID dei giochi e i percorsi delle copertine.

public/images/games/: immagini utilizzate nell'applicazione.

## Gestione delle immagini

Ogni gioco contiene una proprietà image, che identifica il percorso della relativa copertina.

Le immagini sono conservate nella cartella:

public/images/games/

I percorsi delle immagini vengono associati direttamente ai dati dei giochi, permettendo ai componenti dell'interfaccia di utilizzare la proprietà game.image sia nella modalità locale sia nella modalità API.

## File di supporto

Nella repository frontend sono presenti anche alcuni file di supporto provenienti dal backend utilizzato durante l'esercitazione:

- types.ts: definizione del modello Game e delle sue proprietà.

- database/game.json: dati dei giochi utilizzati dal backend.

Questi file sono conservati a scopo documentale e per facilitare la consultazione della struttura dei dati. La versione demo pubblica utilizza invece l'array locale presente in src/data/games.js.

## Obiettivi del progetto

BoardGame Compare è stato realizzato per mettere in pratica le competenze acquisite durante il percorso di formazione, con particolare attenzione a:

Organizzazione di un'applicazione React attraverso componenti riutilizzabili.

Gestione dello stato locale e condiviso.

Creazione e utilizzo di Custom Hooks.

Navigazione tra pagine tramite React Router DOM.

Recupero e gestione asincrona dei dati tramite Fetch API e Promise.all.

Persistenza dei dati nel browser tramite localStorage.

Realizzazione di un'interfaccia responsive.