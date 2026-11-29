/* ==========================================================
   PUZZLE - JavaScript semplice, senza librerie
   ==========================================================

   COSA FA
   1. Carica un'immagine e la divide in N x N tessere.
   2. Sulla sinistra crea una board con N x N caselle vuote.
   3. Sulla destra sparpaglia le tessere in disordine.
   4. Il giocatore trascina le tessere nelle caselle.
   5. Quando ogni tessera è nella casella giusta, l'immagine
      si sposta al centro dello schermo e le tessere (sbiadite)
      vengono coperte dalla versione nitida.

   COME SI SCEGLIE N E L'IMMAGINE
   Dall'indirizzo della pagina, ad esempio:
     puzzle.html?n=4&puzzle=treno
   Se non si scrive niente: n = 3 e il puzzle del cavallo.
   La lista dei puzzle è nella sezione CONFIGURAZIONE.

   IDEA CHIAVE: COME UNA TESSERA MOSTRA SOLO "IL SUO PEZZO"
   Ogni tessera è un <div> che ha come sfondo l'immagine intera,
   ingrandita N volte (background-size: N*100%).
   Poi spostiamo lo sfondo (background-position) per far
   vedere solo il pezzetto giusto. Non serve tagliare
   davvero l'immagine!

   PERCHÉ "POINTER EVENTS" E NON IL DRAG & DROP DI HTML
   Gli eventi pointerdown / pointermove / pointerup funzionano
   uguale con mouse, dito (tablet/telefono) e penna.
   Il drag & drop nativo di HTML invece non funziona col dito.
   ========================================================== */


/* ----------------------------------------------------------
   1. CONFIGURAZIONE
   ---------------------------------------------------------- */

// URLSearchParams legge i parametri dopo il "?" nell'indirizzo
const parametri = new URLSearchParams(window.location.search);

// LISTA DEI PUZZLE DISPONIBILI
// Ogni puzzle ha DUE immagini uguali:
//   tessere  -> versione sbiadita, usata per i pezzi da trascinare
//   completa -> versione nitida, mostrata quando il puzzle è finito
// Per scegliere quale usare: puzzle.html?puzzle=topo
// (le immagini stanno nella cartella "assets")
const PUZZLE = {
    cavallo: { tessere: '05-PUZZLE_CAVALLO_2.jpg', completa: '05-PUZZLE_CAVALLO_1.jpg' },
    topo:    { tessere: '05-PUZZLE_TOPO_2.jpg',    completa: '05-PUZZLE_TOPO_1.jpg' },
    treno:   { tessere: '05-PUZZLE_TRENO_2.jpg',   completa: '05-PUZZLE_TRENO_1.jpg' }
};

// puzzle usato se nell'indirizzo non si sceglie niente
const PUZZLE_DEFAULT = 'cavallo';

// se il nome nell'indirizzo non esiste nella lista uso quello di default
const scelto = PUZZLE[parametri.get('puzzle')] || PUZZLE[PUZZLE_DEFAULT];

// Si può anche passare un'immagine qualsiasi con ?img=elf.png
// (in quel caso la stessa immagine serve sia per le tessere sia alla fine)
const IMMAGINE = 'assets/' + (parametri.get('img') || scelto.tessere);
const IMMAGINE_COMPLETA = 'assets/' + (parametri.get('img') || scelto.completa);

// numero di righe e colonne. parseInt trasforma il testo "4" nel numero 4
let N = parseInt(parametri.get('n'), 10);

// se il valore non è valido (non è un numero, troppo piccolo o troppo
// grande) torno al valore di default
if (isNaN(N) || N < 2 || N > 10) {
    N = 3;
}

// quanto possono essere storte (al massimo) le tessere sparse, in gradi
const ROTAZIONE_MASSIMA = 15;

// Link "Torna al calendario": di base porta a index.html.
// Se siamo arrivati dal calendario 3D, il suo link aggiunge ?da=3d
// all'indirizzo, e allora torniamo lì.
if (parametri.get('da') === '3d') {
    document.getElementById('torna').href = 'avvento_3d.html';
}


/* ----------------------------------------------------------
   2. ELEMENTI DELLA PAGINA E VARIABILI DI STATO
   ---------------------------------------------------------- */

const pagina = document.querySelector('.page');
const areaTarget = document.querySelector('.area-target');
const target = document.querySelector('.target');
const source = document.querySelector('.source');

// rapporto larghezza / altezza dell'immagine (es. 0.8 = più alta che larga)
let rapporto = 1;

// dimensione in pixel di una tessera (calcolata in ridimensiona())
let tesseraLarghezza = 0;
let tesseraAltezza = 0;

// diventa true quando il puzzle è risolto: da lì in poi non si trascina più
let completato = false;

// informazioni sulla tessera che stiamo trascinando in questo momento
let trascinata = null;     // l'elemento <div> della tessera (null = nessuna)
let provenienza = null;    // dove si trovava prima (una casella oppure la source)
let distanzaX = 0;         // distanza tra il puntatore e l'angolo della tessera
let distanzaY = 0;


/* ----------------------------------------------------------
   3. AVVIO
   Prima carico l'immagine: mi serve sapere quanto è larga
   e alta per costruire la board con le giuste proporzioni.
   ---------------------------------------------------------- */

const immagine = new Image();

// onload viene chiamata quando l'immagine è stata scaricata
immagine.onload = function () {
    rapporto = immagine.naturalWidth / immagine.naturalHeight;

    creaCaselle();
    creaTessere();
    ridimensiona();

    // se la finestra cambia dimensione ricalcolo tutto
    window.addEventListener('resize', ridimensiona);
};

// onerror viene chiamata se l'immagine non esiste o non si può caricare
immagine.onerror = function () {
    alert('Impossibile caricare l\'immagine: ' + IMMAGINE);
};

// assegnare src fa partire il caricamento
immagine.src = IMMAGINE;

// L'immagine completa (nitida) la metto subito dentro la board, sopra
// le caselle ma invisibile (il CSS le dà opacity: 0). Così il browser
// la scarica in anticipo e alla vittoria basta farla apparire.
const immagineCompleta = document.createElement('img');
immagineCompleta.className = 'immagine-completa';
immagineCompleta.src = IMMAGINE_COMPLETA;
immagineCompleta.alt = '';
target.appendChild(immagineCompleta);


/* ----------------------------------------------------------
   4. CREAZIONE DELLA BOARD (caselle vuote a sinistra)
   ---------------------------------------------------------- */

function creaCaselle() {
    // diciamo alla griglia CSS quante righe e colonne usare
    // repeat(3, 1fr) significa "3 colonne tutte uguali"
    target.style.gridTemplateColumns = 'repeat(' + N + ', 1fr)';
    target.style.gridTemplateRows = 'repeat(' + N + ', 1fr)';

    // due cicli uno dentro l'altro: per ogni riga, per ogni colonna
    for (let riga = 1; riga <= N; riga++) {
        for (let colonna = 1; colonna <= N; colonna++) {
            const casella = document.createElement('div');
            casella.className = 'target-item';
            casella.id = 'target_' + riga + '_' + colonna;

            // "dataset" salva dati personalizzati sull'elemento
            // (in HTML diventano gli attributi data-riga e data-colonna).
            // Ci serviranno per controllare se il puzzle è risolto.
            casella.dataset.riga = riga;
            casella.dataset.colonna = colonna;

            target.appendChild(casella);
        }
    }
}


/* ----------------------------------------------------------
   5. CREAZIONE DELLE TESSERE (sparse a destra)
   ---------------------------------------------------------- */

function creaTessere() {
    // Per non far sovrapporre le tessere, divido la source in N x N
    // "posti" e assegno a ogni tessera un posto diverso, mescolato a caso.
    const posti = [];
    for (let i = 0; i < N * N; i++) {
        posti.push(i); // 0, 1, 2, ... N*N-1
    }
    mescola(posti);

    for (let riga = 1; riga <= N; riga++) {
        for (let colonna = 1; colonna <= N; colonna++) {
            const tessera = document.createElement('div');
            tessera.className = 'source-item';
            tessera.id = 'source_' + riga + '_' + colonna;

            // la posizione GIUSTA di questa tessera
            tessera.dataset.riga = riga;
            tessera.dataset.colonna = colonna;

            // --- il pezzo di immagine da mostrare ---
            // l'immagine è grande N volte la tessera
            tessera.style.backgroundImage = 'url("' + IMMAGINE + '")';
            tessera.style.backgroundSize = (N * 100) + '% ' + (N * 100) + '%';

            // background-position in percentuale: 0% = tutto a sinistra (o in alto),
            // 100% = tutto a destra (o in basso). Con N=3 le colonne
            // 1, 2, 3 diventano 0%, 50%, 100%.
            const percentualeX = (colonna - 1) / (N - 1) * 100;
            const percentualeY = (riga - 1) / (N - 1) * 100;
            tessera.style.backgroundPosition = percentualeX + '% ' + percentualeY + '%';

            // --- posizione mescolata e leggera rotazione ---
            // Prendo il primo posto libero dalla lista mescolata
            // (pop() lo toglie dalla lista, così nessun altro lo riceve).
            // Dal numero del posto ricavo colonna e riga nella source:
            // es. con N=3 il posto 7 è colonna 1, riga 2 (contando da 0).
            const posto = posti.pop();
            const postoColonna = posto % N;
            const postoRiga = Math.floor(posto / N);

            // Salvo la posizione come "frazione" dello spazio libero
            // (0 = tutto a sinistra, 1 = tutto a destra), così se la
            // finestra cambia dimensione la tessera resta proporzionata.
            // Aggiungo un piccolo spostamento casuale per un effetto "sparso".
            tessera.dataset.x = limita(postoColonna / (N - 1) + scartoCasuale(), 0, 1);
            tessera.dataset.y = limita(postoRiga / (N - 1) + scartoCasuale(), 0, 1);

            // rotazione tra -ROTAZIONE_MASSIMA e +ROTAZIONE_MASSIMA gradi,
            // usata dal CSS (var(--rotazione))
            const gradi = (Math.random() * 2 - 1) * ROTAZIONE_MASSIMA;
            tessera.style.setProperty('--rotazione', gradi + 'deg');

            // quando si preme sulla tessera inizia il trascinamento
            tessera.addEventListener('pointerdown', iniziaTrascinamento);

            source.appendChild(tessera);
        }
    }
}


/* ----------------------------------------------------------
   6. DIMENSIONI
   Calcola quanto deve essere grande la board per stare nella
   colonna sinistra senza deformare l'immagine.
   Viene chiamata all'avvio e ogni volta che la finestra cambia.
   ---------------------------------------------------------- */

function ridimensiona() {
    // spazio disponibile nella colonna sinistra
    const spazioLarghezza = areaTarget.clientWidth;
    const spazioAltezza = areaTarget.clientHeight;

    // provo a usare tutta la larghezza...
    let boardLarghezza = spazioLarghezza;
    let boardAltezza = boardLarghezza / rapporto;

    // ...ma se così la board è troppo alta, uso tutta l'altezza
    if (boardAltezza > spazioAltezza) {
        boardAltezza = spazioAltezza;
        boardLarghezza = boardAltezza * rapporto;
    }

    target.style.width = boardLarghezza + 'px';
    target.style.height = boardAltezza + 'px';

    // una tessera è grande quanto una casella
    tesseraLarghezza = boardLarghezza / N;
    tesseraAltezza = boardAltezza / N;

    // passo le misure al CSS tramite variabili (--tessera-w e --tessera-h).
    // Le scrivo su <html> (document.documentElement) e non sulla .page:
    // durante il trascinamento la tessera viene spostata dentro <body>,
    // fuori dalla .page, e lì non "vedrebbe" le variabili (diventerebbe
    // larga e alta 0, cioè invisibile). Da <html> invece le eredita ovunque.
    document.documentElement.style.setProperty('--tessera-w', tesseraLarghezza + 'px');
    document.documentElement.style.setProperty('--tessera-h', tesseraAltezza + 'px');

    // riposiziono le tessere che sono ancora nella source
    const tessereSparse = source.querySelectorAll('.source-item');
    tessereSparse.forEach(posizionaNellaSource);

    // se il puzzle è già finito, ricentro l'immagine
    if (completato) {
        centraBoard();
    }
}

// mette una tessera nella source, nel punto indicato da dataset.x e dataset.y
function posizionaNellaSource(tessera) {
    // Una tessera ruotata "sporge" un po' oltre il suo rettangolo.
    // Calcolo quanto sporge con la rotazione massima e lo tengo
    // come margine su ogni lato, così non esce mai dallo schermo.
    const margineX = sporgenzaX();
    const margineY = sporgenzaY();

    // spazio libero = dimensione della source meno la tessera e i margini
    const liberoX = source.clientWidth - tesseraLarghezza - 2 * margineX;
    const liberoY = source.clientHeight - tesseraAltezza - 2 * margineY;

    tessera.style.left = (margineX + tessera.dataset.x * liberoX) + 'px';
    tessera.style.top = (margineY + tessera.dataset.y * liberoY) + 'px';
}

// Quanti pixel sporge una tessera ruotata di ROTAZIONE_MASSIMA gradi,
// a destra e a sinistra. Formula della geometria del rettangolo ruotato:
// la larghezza ingombrata diventa  larghezza*cos + altezza*sin
// e quello che avanza lo divido a metà (metà per lato).
function sporgenzaX() {
    const angolo = ROTAZIONE_MASSIMA * Math.PI / 180; // gradi -> radianti
    const ingombro = tesseraLarghezza * Math.cos(angolo) + tesseraAltezza * Math.sin(angolo);
    return (ingombro - tesseraLarghezza) / 2;
}

// stessa cosa ma in alto e in basso
function sporgenzaY() {
    const angolo = ROTAZIONE_MASSIMA * Math.PI / 180;
    const ingombro = tesseraLarghezza * Math.sin(angolo) + tesseraAltezza * Math.cos(angolo);
    return (ingombro - tesseraAltezza) / 2;
}


/* ----------------------------------------------------------
   7. TRASCINAMENTO
   Tre fasi:
     pointerdown -> iniziaTrascinamento (prendo la tessera)
     pointermove -> muovi               (la tessera segue il puntatore)
     pointerup   -> rilascia            (decido dove appoggiarla)
   ---------------------------------------------------------- */

function iniziaTrascinamento(evento) {
    if (completato) {
        return; // puzzle finito: niente più trascinamenti
    }

    // evita comportamenti automatici del browser (selezione, scroll, ...)
    evento.preventDefault();

    // currentTarget = l'elemento a cui abbiamo collegato l'evento, cioè la tessera
    trascinata = evento.currentTarget;
    provenienza = trascinata.parentElement;

    // getBoundingClientRect() dice dove si trova l'elemento sullo schermo.
    // Uso il centro perché la tessera potrebbe essere ruotata.
    const rettangolo = trascinata.getBoundingClientRect();
    const centroX = rettangolo.left + rettangolo.width / 2;
    const centroY = rettangolo.top + rettangolo.height / 2;
    const sinistra = centroX - tesseraLarghezza / 2;
    const sopra = centroY - tesseraAltezza / 2;

    // mi ricordo dove ho "afferrato" la tessera, così non salta sotto il puntatore
    distanzaX = evento.clientX - sinistra;
    distanzaY = evento.clientY - sopra;

    // sposto la tessera dentro <body>: così può volare su tutta la pagina
    document.body.appendChild(trascinata);
    trascinata.classList.add('in-trascinamento');
    trascinata.style.left = sinistra + 'px';
    trascinata.style.top = sopra + 'px';

    // ascolto i movimenti su tutto il documento (non solo sulla tessera),
    // altrimenti muovendo veloce il puntatore "scapperebbe" dalla tessera
    document.addEventListener('pointermove', muovi);
    document.addEventListener('pointerup', rilascia);
}

function muovi(evento) {
    // clientX / clientY = posizione del puntatore sullo schermo
    trascinata.style.left = (evento.clientX - distanzaX) + 'px';
    trascinata.style.top = (evento.clientY - distanzaY) + 'px';
}

function rilascia(evento) {
    // smetto di ascoltare: il trascinamento è finito
    document.removeEventListener('pointermove', muovi);
    document.removeEventListener('pointerup', rilascia);

    // cosa c'è sotto il puntatore? La tessera trascinata non viene
    // trovata grazie a "pointer-events: none" della classe .in-trascinamento.
    // ATTENZIONE all'ordine: questa riga deve stare PRIMA di togliere la
    // classe, altrimenti elementFromPoint troverebbe la tessera stessa
    // (che è proprio sotto il dito) invece della casella.
    const sotto = document.elementFromPoint(evento.clientX, evento.clientY);

    trascinata.classList.remove('in-trascinamento');

    // closest() risale gli elementi "genitori" finché trova una casella.
    // Serve perché sotto il puntatore potrebbe esserci la tessera
    // già appoggiata DENTRO la casella.
    let casella = null;
    if (sotto) {
        casella = sotto.closest('.target-item');
    }

    if (casella) {
        appoggiaNellaCasella(trascinata, casella);
    } else {
        rimettiNellaSource(trascinata, evento.clientX, evento.clientY);
    }

    trascinata = null;
    provenienza = null;

    controllaVittoria();
}

// appoggia la tessera in una casella della board
function appoggiaNellaCasella(tessera, casella) {
    // la casella è già occupata da un'altra tessera?
    const occupante = casella.querySelector('.source-item');

    if (occupante) {
        if (provenienza.classList.contains('target-item')) {
            // la tessera arrivava da un'altra casella: le scambio di posto
            provenienza.appendChild(occupante);
        } else {
            // la tessera arrivava dalla source: l'occupante torna nella source
            occupante.dataset.x = Math.random();
            occupante.dataset.y = Math.random();
            source.appendChild(occupante);
            posizionaNellaSource(occupante);
        }
    }

    casella.appendChild(tessera);

    // tolgo left/top: dentro la casella non servono
    tessera.style.left = '';
    tessera.style.top = '';
}

// rimette la tessera nella source, più o meno dove è stata lasciata
function rimettiNellaSource(tessera, puntatoreX, puntatoreY) {
    const rettangoloSource = source.getBoundingClientRect();

    // stessi margini usati in posizionaNellaSource()
    const margineX = sporgenzaX();
    const margineY = sporgenzaY();
    const liberoX = rettangoloSource.width - tesseraLarghezza - 2 * margineX;
    const liberoY = rettangoloSource.height - tesseraAltezza - 2 * margineY;

    // posizione dell'angolo in alto a sinistra della tessera,
    // misurata dall'angolo della source (tolto il margine)
    const sinistra = puntatoreX - distanzaX - rettangoloSource.left - margineX;
    const sopra = puntatoreY - distanzaY - rettangoloSource.top - margineY;

    // trasformo in frazione (0..1) e la "blocco" dentro i limiti,
    // così se la lascio fuori dalla source rientra dal bordo più vicino
    tessera.dataset.x = limita(sinistra / liberoX, 0, 1);
    tessera.dataset.y = limita(sopra / liberoY, 0, 1);

    source.appendChild(tessera);
    posizionaNellaSource(tessera);
}

/* ----------------------------------------------------------
   FUNZIONI DI AIUTO
   ---------------------------------------------------------- */

// mescola gli elementi di un array a caso (algoritmo di Fisher-Yates):
// partendo dal fondo, scambio ogni elemento con uno a caso prima di lui
function mescola(lista) {
    for (let i = lista.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const temporaneo = lista[i];
        lista[i] = lista[j];
        lista[j] = temporaneo;
    }
}

// un numero a caso tra -0.05 e +0.05 (piccolo spostamento)
function scartoCasuale() {
    return Math.random() * 0.1 - 0.05;
}

// restituisce "valore" ma mai più piccolo di "minimo" né più grande di "massimo"
function limita(valore, minimo, massimo) {
    return Math.min(Math.max(valore, minimo), massimo);
}


/* ----------------------------------------------------------
   8. VITTORIA
   ---------------------------------------------------------- */

function controllaVittoria() {
    const caselle = target.querySelectorAll('.target-item');

    // controllo una casella alla volta: basta che una sia sbagliata
    // (o vuota) per dire che il puzzle non è ancora risolto
    for (const casella of caselle) {
        const tessera = casella.querySelector('.source-item');

        if (!tessera) {
            return; // casella vuota
        }
        if (tessera.dataset.riga !== casella.dataset.riga ||
            tessera.dataset.colonna !== casella.dataset.colonna) {
            return; // tessera nel posto sbagliato
        }
    }

    // se arrivo qui tutte le caselle sono giuste!
    completato = true;
    // il CSS nasconde la source e le righe e fa apparire l'immagine nitida
    pagina.classList.add('completato');
    centraBoard();
}

// sposta la board al centro della finestra.
// La transizione CSS su "transform" rende lo spostamento animato.
function centraBoard() {
    // tolgo un eventuale spostamento precedente per misurare la posizione "vera"
    target.style.transition = 'none';
    target.style.transform = 'none';
    const rettangolo = target.getBoundingClientRect();
    target.style.transition = ''; // torna la transizione del CSS

    // di quanto devo spostarla perché il suo centro coincida
    // con il centro della finestra?
    const spostamentoX = window.innerWidth / 2 - (rettangolo.left + rettangolo.width / 2);
    const spostamentoY = window.innerHeight / 2 - (rettangolo.top + rettangolo.height / 2);

    // requestAnimationFrame aspetta il prossimo "disegno" della pagina:
    // così il browser vede il punto di partenza e anima lo spostamento
    requestAnimationFrame(function () {
        target.style.transform = 'translate(' + spostamentoX + 'px, ' + spostamentoY + 'px)';
    });
}
