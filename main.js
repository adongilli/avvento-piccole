// Mese in cui si aprono le caselle. ATTENZIONE: in JavaScript i mesi
// partono da 0, quindi 0 = gennaio, 10 = novembre, 11 = dicembre.
// Per fare prove a novembre mettere 10, e rimettere 11 prima di pubblicare.
const MESE_AVVENTO = 11;

// PER LE PROVE: fa finta che oggi sia questo giorno del mese MESE_AVVENTO.
// Esempio: 15 -> dall'1 al 14 apribili, il 15 brilla, dal 16 bloccate.
// IMPORTANTE: rimettere null prima di pubblicare, così usa la data vera.
const GIORNO_PROVA = null

document.addEventListener("DOMContentLoaded", () => {
    const template = document.getElementById('card-template');
    const container = document.getElementById('container');
    function getYouTubeId(url) {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
    return match ? match[1] : null;
}
     const days = [
        {
            day: 1,
            type: "story",
            image: "assets/01-storia.png",
            text: "Il nostro viaggio di attesa del Natale inizia con...la storia di un Balletto Magico",
            link: "",
            download: "pdf/01-storia.pdf",
            audio: ""
        },
        {
            day: 2,
            type: "video",
            image: "",
            text: "Questo video ti farà vedere come inizia questa MAGICA storia…",
            link: "https://www.youtube.com/watch?v=lfCSlE2tQco&list=RDlfCSlE2tQco&start_radio=1",
            download: "",
            audio: ""
        },
        {
            day: 3,
            type: "coloring",
            image: "assets/03-colora.png",
            text: "Ecco il nostro amico Schiaccianoci",
            link: "",
            download: "pdf/03-colora.pdf",
            audio: ""
        },
        {
            day: 4,
            type: "music",
            image: "assets/04-schiaccianoci.png",
            text: "Per te una bellissima musica …marciamo tutti insieme per scacciare il Re dei Topi",
            link: "",
            download: "",
            audio: "audio/04-Tchaikovsky- The Nutcracker, Op. 71 - Marche.mp3"
        },
        {
            day: 5,
            type: "puzzle",
            image: "assets/05-puzzle.png",
            text: "Aguzza la vista…giochiamo!",
            link: "",
            download: "",
            audio: ""
        },
        {
            day: 6,
            type: "recipe",
            image: "assets/06-ricetta.png",
            text: "Per una dolce attesa…ci vuole una dolce ricetta!",
            link: "",
            download: "pdf/06-ricetta-stampini.pdf",
            audio: ""
        },
        {
            day: 7,
            type: "coloring",
            image: "assets/07-colorare.png",
            text: "…Si colora e si decora!",
            link: "",
            download: "pdf/07-colorare.pdf",
            audio: ""
        },
        {
            day: 8,
            type: "memory",
            image: "assets/08-memory.png",
            text: "Gioca con la mamma e il papà….chi avrà più memoria vincerà!",
            link: "",
            download: "pdf/08-memory.pdf",
            audio: ""
        },
        {
            day: 9,
            type: "video",
            image: "",
            text: "Mettetevi comodi…arriva la neve!",
            link: "https://www.youtube.com/watch?v=fLKhWl3tEkk&list=RDfLKhWl3tEkk&start_radio=1",
            download: "",
            audio: ""
        },
        {
            day: 10,
            type: "craft",
            image: "assets/10-bacchetta.png",
            text: "…Pronti per fare magie?!",
            link: "",
            download: "pdf/10-bacchetta.pdf",
            audio: ""
        },
        {
            day: 11,
            type: "music",
            image: "assets/11-carillon.png",
            text: "C’è una musica per voi….la riconoscete?",
            link: "",
            download: "",
            audio: "audio/11-Tchaikovsky- The Nutcracker, Op. 71 - Danse Chinoise.mp3"
        },
        {
            day: 12,
            type: "craft",
            image: "assets/12-fiocchi.png",
            text: "…Si colora e si decora!",
            link: "",
            download: "pdf/12-fiocchi.pdf",
            audio: ""
        },
        {
            day: 13,
            type: "recipe",
            image: "assets/13-ricetta.png",
            text: "Ecco una dolce ricetta che arriva direttamente dal Paese dei Dolci",
            link: "",
            download: "pdf/13-ricetta2.pdf",
            audio: ""
        },
        {
            day: 14,
            type: "maze",
            image: "assets/14-labirinto.png",
            text: "Giochiamo!",
            link: "",
            download: "pdf/14-labirinti.pdf",
            audio: ""
        },
        {
            day: 15,
            type: "video",
            image: "",
            text: "Ecco Clara con le sue amiche…tu chi vuoi essere?",
            link: "https://www.youtube.com/watch?v=V32zWkB1MiY&list=RDV32zWkB1MiY&start_radio=1",
            download: "",
            audio: ""
        },
        {
            day: 16,
            type: "craft",
            image: "assets/16-maschera.png",
            text: "…Travestiamoci!",
            link: "",
            download: "pdf/16-maschera.pdf",
            audio: ""
        },
        {
            day: 17,
            type: "music",
            image: "assets/17-ballerina.jpg",
            text: "…Indossa la maschera…e balla!",
            link: "",
            download: "",
            audio: "audio/17- Tchaikovsky- The Nutcracker, Op. 71 - Danse De La Fée Dragée.mp3"
        },
        {
            day: 18,
            type: "game",
            image: "assets/18-lente.png",
            text: "Aguzza la vista…giochiamo!",
            link: "",
            download: "pdf/18-mix.pdf",
            audio: ""
        },
        {
            day: 19,
            type: "craft",
            image: "assets/19-biglietto.png",
            text: "Un piccolo pensiero da dare a chi vuoi bene",
            link: "",
            download: "pdf/19-biglietto.pdf",
            audio: ""
        },
        {
            day: 20,
            type: "music",
            image: "assets/20-danza-russa.jpg",
            text: "Anche oggi si balla!",
            link: "",
            download: "",
            audio: "audio/20-Tchaikovsky- The Nutcracker, Op. 71 - Danse Russe (Trépak).mp3"
        },
        {
            day: 21,
            type: "game",
            image: "assets/21-topolino.png",
            text: "Giochiamo con i nostri nuovi amici",
            link: "",
            download: "pdf/21-ordine.pdf",
            audio: ""
        },
        {
            day: 22,
            type: "coloring",
            image: "assets/22-vestiti.png",
            text: "Aiuta i ballerini a prepararsi…sono in ritardo per lo spettacolo….",
            link: "",
            download: "pdf/22-vestiti.pdf",
            audio: ""
        },
        {
            day: 23,
            type: "video",
            image: "",
            text: "…Pronte a ballare con i fiori nel regno dei dolci?!",
            link: "https://www.youtube.com/watch?v=Giz63rP8xeM&list=RDGiz63rP8xeM&start_radio=1",
            download: "",
            audio: ""
        },
        {
            day: 24,
            type: "theatre",
            image: "assets/24-teatro.png",
            text: "Ultimo giorno d’attesa…prepara il tuo spettacolo!",
            link: "",
            download: "pdf/24- teatro.pdf",
            audio: ""
        },
        {
            day: 25,
            type: "video",
            image: "",
            text: "BUON NATALE! e buona visione del balletto con tutta la famiglia",
            link: "https://www.youtube.com/watch?v=ya4DasxL47g&list=RDya4DasxL47g&start_radio=1",
            download: "",
            audio: ""
        }
    ]
    
    const quiz = {
        title: "Che ballerina sei a Natale?",
        questions: [
            {
                q: "",
                ans: [
                    {text: ""},
                    {text: ""},
                    {text: ""}
                ]
            }
        ],
        results: {
            a: {text: ""},
            b: {text: ""},
            c: {text: ""}
        }
    };
    
    // Ti manca di salvare lo stato dei giorni aperti, non avendo il backend, puoi usare localStorage per salvare i giorni aperti. Ecco un esempio di come potresti fare:
    // Salva i giorni aperti in localStorage (il localStorage è un oggetto che permette di salvare dati nel browser dell'utente)
    // nel localStorage puoi salvare un array di numeri che rappresentano i giorni aperti, ad esempio: [1, 2, 3] significa che i giorni 1, 2 e 3 sono stati aperti.
    // usiamo JSON.parse perche nel localStorage i dati vengono salvati come stringhe, quindi dobbiamo convertirli in array.
    // la parte finale || [] serve a dire che se non ci sono giorni aperti salvati, allora l'array sarà vuoto.

    // RESET: se nell'indirizzo c'è "reset" (es. index.html?reset oppure ?reset=1)
    // cancello i giorni salvati, così tutte le caselle ripartono chiuse.
    // URLSearchParams legge i parametri dopo il "?"; has() dice se c'è quel nome.
    const parametri = new URLSearchParams(window.location.search);
    if (parametri.has('reset')) {
        localStorage.removeItem('openDaysPiccole');
        // tolgo "reset" dall'indirizzo (senza ricaricare la pagina):
        // così se poi si ricarica, le caselle aperte non vengono richiuse di nuovo
        parametri.delete('reset');
        const resto = parametri.toString();
        history.replaceState(null, '', window.location.pathname + (resto ? '?' + resto : ''));
    }

    const openDays = JSON.parse(localStorage.getItem('openDaysPiccole')) || [];

    // data di oggi (calcolata prima del ciclo: serve per sapere quali giorni sono bloccati)
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // se stiamo facendo una prova, sostituisco la data vera con quella finta
    // (setMonth cambia mese e giorno insieme, l'anno resta quello attuale)
    if (GIORNO_PROVA !== null) {
        today.setMonth(MESE_AVVENTO, GIORNO_PROVA);
    }

    for(let i = 1; i <= 25; i++){
         const d = days[i - 1];
        const clone = template.content.cloneNode(true);
        const dayBox = clone.querySelector('.day-box');
        const numberSpan = clone.querySelector('.card-number');
        const back = clone.querySelector('.card-back');
        dayBox.setAttribute('data-day', i);
        numberSpan.textContent = i;

        // il 25 resta da solo sull'ultima riga: gli do una classe
        // così nel CSS possiamo limitarne la grandezza (vedi .card-container.natale)
        if (i === 25) {
            clone.querySelector('.card-container').classList.add('natale');
        }

        // Aggiungi la classe 'is-flipped' se il giorno è già aperto
        if (openDays.includes(i)) {
            dayBox.classList.add('alreadyflipped');
        }

        dayBox.addEventListener('click', () => {
            dayBox.classList.toggle('is-flipped');
            // Aggiorna la lista dei giorni aperti in localStorage
            if (dayBox.classList.contains('is-flipped')) {
                // conteggio: quale casella è stata aperta (vedi conta.js)
                if (window.contaAvvento) window.contaAvvento.casella(i);
                // aggiorno l'array openDays solo se il giorno non è già presente
                if (!openDays.includes(i))
                    openDays.push(i);
            } else {
                // rimuovo il giorno dall'array openDays
                // uso indexOf per trovare l'indice dell'elemento da rimuovere
                const index = openDays.indexOf(i);
                if (index > -1) {
                    // uso splice per rimuovere l'elemento dall'array tramite l'indice trovato
                    openDays.splice(index, 1);
                }
            }
            // Salvo l'array aggiornato in localStorage
            localStorage.setItem('openDaysPiccole', JSON.stringify(openDays));
        });

        container.appendChild(clone);

        // GIORNO BLOCCATO: non costruisco il retro della carta (testo, immagini,
        // video...). Così il browser non scarica niente di quel giorno finché non
        // arriva la sua data; dal giorno dopo le sue immagini restano in cache.
        // "continue" salta il resto del ciclo e passa al giorno successivo.
        const dataCasella = new Date(today.getFullYear(), MESE_AVVENTO, i);
        if (dataCasella > today) {
            // se era salvato come aperto (es. dopo una prova), lo mostro chiuso
            dayBox.classList.remove('is-flipped', 'alreadyflipped');
            continue;
        }
        const content = document.createElement("div");
        content.className = "cont";
        content.innerHTML=`<h2 class="text">${d.text}</h2>`;
        back.appendChild(content);
        if(d.image!=""){
            const img = document.createElement("img");
            // "lazy": il browser scarica l'immagine solo quando la carta
            // si avvicina alla parte visibile della pagina (va messo PRIMA di src)
            img.loading = "lazy";
            img.src = d.image;
            img.className = "image"
            content.appendChild(img);
        }
        // giorno del puzzle: pulsante che apre il gioco (puzzle.html)
        if (d.type === "puzzle") {
            const gioca = document.createElement("a");
            gioca.href = "puzzle.html";
            gioca.className = "gioca-btn";
            gioca.textContent = "🧩 Gioca al puzzle";
            // stopPropagation: il click va al link e non gira la carta
            gioca.addEventListener("click", (e) => e.stopPropagation());
            content.appendChild(gioca);
        }
        if(d.download!=""){
            const icon = document.createElement("img");
            icon.src = "assets/icon-download.png";
            icon.className = "logo-download";
            const a = document.createElement("a");
            // stesso errore delle grandi, non hai pdf ma download
            //a.href = d.pdf;
            a.href = d.download
            a.download = d.text + ".pdf";  
            a.addEventListener('click', (e) => e.stopPropagation());
            back.appendChild(a);
            a.appendChild(icon);
        };
        if (d.audio != "") {
            const player = new Audio(d.audio);
            player.preload = "none";

            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "audio-btn";
            btn.innerHTML = '<img src="assets/play.svg" alt="audio">'; // ti ho cambiato la immagine con il play  
  

            // "evt" tra le parentesi è l'evento del click: serve per poter
            // chiamare evt.stopPropagation() (senza, evt non esisterebbe)
            btn.addEventListener("click", (evt) => {
                 evt.stopPropagation() // ti ho aggiunto cosi non si chiude se fai click sull'icona, ti ho cancellato sotto perche lo avevi messo sbagliato
                if (player.paused) {
                    player.play();
                    btn.innerHTML = '<img src="assets/stop.svg" alt="audio">';
                } else {
                    btn.innerHTML = '<img src="assets/play.svg" alt="audio">';
                    player.pause();
                }
                // btn.addEventListener('click', (e) => e.stopPropagation()); // questo non va bene, ogni volta che premi aggiungi un listener click che poi si sofrappongono e non partono.
            });
            back.appendChild(btn);
        }
        if (d.link != "") {
            const videoId = getYouTubeId(d.link);

            if (videoId) {
                // Al posto del video incorporato (troppo piccolo nella carta)
                // mostro la copertina con il play: cliccando, il video parte
                // GRANDE sopra la pagina (vedi apriVideo più sotto).
                // È un link a YouTube: se il JavaScript del video non funzionasse,
                // il click aprirebbe comunque YouTube in una nuova scheda.
                const wrapper = document.createElement("a");
                wrapper.className = "video-wrapper";
                wrapper.href = d.link;
                wrapper.target = "_blank";
                wrapper.rel = "noopener";

                // YouTube pubblica la copertina di ogni video a un indirizzo fisso.
                // "maxresdefault" è quella grande; se manca, si passa a "hqdefault".
                const copertina = document.createElement("img");
                copertina.loading = "lazy"; // come per le immagini: solo quando serve
                copertina.src = "https://img.youtube.com/vi/" + videoId + "/maxresdefault.jpg";
                copertina.alt = "Guarda il video";
                copertina.onerror = function () {
                    copertina.onerror = null; // evita di riprovare all'infinito
                    copertina.src = "https://img.youtube.com/vi/" + videoId + "/hqdefault.jpg";
                };

                // il cerchio rosso con il triangolo del play
                const play = document.createElement("span");
                play.className = "video-play";
                play.textContent = "▶";

                wrapper.appendChild(copertina);
                wrapper.appendChild(play);

                wrapper.addEventListener("click", (e) => {
                    e.preventDefault();   // niente nuova scheda
                    e.stopPropagation();  // così la carta non si richiude
                    apriVideo(videoId, d.link);
                });

                content.appendChild(wrapper);
            }
        }
    }


    //const openedDaysFromBackend = [?];
    const dayBoxes = document.querySelectorAll('.day-box');

    dayBoxes.forEach(box =>{ 

        const dayNum = parseInt(box.getAttribute('data-day'));

        // data della casella: giorno "dayNum" del mese MESE_AVVENTO (vedi in cima al file)
        const boxDate = new Date(today.getFullYear(), MESE_AVVENTO, dayNum);
        boxDate.setHours(0, 0, 0, 0);

        if(boxDate.getTime() === today.getTime()){
            box.classList.add('today');
            box.classList.add('selected')
        }
        else if(boxDate > today){
            box.classList.add('locked')
        }
        else{
            /*if(openedDaysFromBackend.includes(dayNum)){
                box.classList.add('open');
            }
            else{
                box.classList.add('closed');
            }*/
           box.classList.add('closed');
        }
    });


    /* ----------------------------------------------------------
       VIDEO GRANDE SOPRA LA PAGINA ("overlay")

       Usiamo il player ufficiale di YouTube (la "IFrame API"):
       rispetto a un semplice <iframe> ci avvisa se un video
       non si può vedere fuori da YouTube (lo decide chi l'ha
       caricato). In quel caso mostriamo un pulsante per
       guardarlo direttamente su YouTube.
       ---------------------------------------------------------- */

    const videoOverlay = document.getElementById("video-overlay");
    const videoRiquadro = document.getElementById("video-riquadro");
    const videoErrore = document.getElementById("video-errore");
    const videoSuYouTube = document.getElementById("video-su-youtube");

    // il player di YouTube in uso (null = nessun video aperto)
    let playerVideo = null;

    // la libreria di YouTube la carico solo la prima volta che serve
    let libreriaYouTubeRichiesta = false;

    // NB: questa è una "function" normale e non una funzione freccia,
    // così si può usare anche più in alto nel codice (nel ciclo delle carte)
    function apriVideo(idVideo, link) {
        // preparo il pulsante di riserva (usato solo se il video è bloccato)
        videoSuYouTube.href = link;
        videoErrore.classList.remove("visibile");

        // il player di YouTube SOSTITUISCE l'elemento che gli diamo con il suo
        // <iframe>: per questo ogni volta creo un <div> nuovo dove "attaccarlo"
        const posto = document.createElement("div");
        posto.id = "video-player";
        videoRiquadro.prepend(posto); // prepend = mettilo come primo figlio

        videoOverlay.classList.add("visibile");

        // la libreria di YouTube è già pronta? creo subito il player.
        // Altrimenti la carico: quando sarà pronta YouTube chiamerà da solo
        // la funzione window.onYouTubeIframeAPIReady (nome deciso da YouTube).
        if (window.YT && window.YT.Player) {
            creaPlayer(idVideo);
        } else {
            window.onYouTubeIframeAPIReady = () => creaPlayer(idVideo);
            if (!libreriaYouTubeRichiesta) {
                libreriaYouTubeRichiesta = true;
                const script = document.createElement("script");
                script.src = "https://www.youtube.com/iframe_api";
                document.head.appendChild(script);
            }
        }
    }

    function creaPlayer(idVideo) {
        // se nel frattempo l'overlay è stato chiuso, non faccio niente
        if (!videoOverlay.classList.contains("visibile")) {
            return;
        }

        playerVideo = new YT.Player("video-player", {
            videoId: idVideo,
            width: "100%",
            height: "100%",
            playerVars: {
                autoplay: 1,    // parte subito
                rel: 0,         // a fine video suggerisce solo video dello stesso canale
                playsinline: 1  // su iPhone resta nella pagina invece di andare a tutto schermo
            },
            events: {
                // chiamata da YouTube se il video non si può riprodurre qui
                // (bloccato dal proprietario, rimosso, pagina aperta come file, ...)
                onError: () => videoErrore.classList.add("visibile")
            }
        });
    }

    function chiudiVideo() {
        videoOverlay.classList.remove("visibile");

        // destroy() ferma il video e toglie il player dalla pagina
        if (playerVideo) {
            playerVideo.destroy();
            playerVideo = null;
        }
        // tolgo anche l'eventuale <div> rimasto (se il player non era ancora partito)
        const posto = document.getElementById("video-player");
        if (posto) {
            posto.remove();
        }
    }

    // si chiude con: la X, un click fuori dal video, il tasto Esc
    document.getElementById("video-chiudi").addEventListener("click", chiudiVideo);

    videoOverlay.addEventListener("click", (e) => {
        // e.target è l'elemento cliccato: se è lo sfondo scuro chiudo
        if (e.target === videoOverlay) {
            chiudiVideo();
        }
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && videoOverlay.classList.contains("visibile")) {
            chiudiVideo();
        }
    });
});


