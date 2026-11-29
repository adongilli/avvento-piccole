// Conteggio delle visite, lato sito. Manda un evento al backend TheRose
// (/api/avvento/evento), che scrive una riga in avvento_eventi.
//
// Non ci sono cookie e non si salva niente nel browser: il backend conta i
// visitatori unici con un hash che cambia ogni giorno. Se la chiamata non va
// (rete, backend spento, blocco degli script) la pagina non se ne accorge: il
// calendario deve funzionare comunque.
//
// Uso: <script src="conta.js" data-sito="piccole" data-pagina="index"></script>
// e, dal codice della pagina, contaAvvento.casella(numero).
(function () {
    const tag = document.currentScript
    const sito = (tag && tag.dataset.sito) || ''
    const pagina = (tag && tag.dataset.pagina) || ''
    const INDIRIZZO = '/api/avvento/evento'

    function manda(dati) {
        try {
            const corpo = JSON.stringify(Object.assign({ sito: sito }, dati))
            // sendBeacon parte anche se la pagina si sta chiudendo (il click su
            // una casella puo' portare via subito, es. il video di YouTube).
            if (navigator.sendBeacon) {
                navigator.sendBeacon(INDIRIZZO, new Blob([corpo], { type: 'application/json' }))
                return
            }
            fetch(INDIRIZZO, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: corpo,
                keepalive: true
            }).catch(function () { })
        }
        catch (err) {
            // Il conteggio non deve mai rompere il calendario.
        }
    }

    window.contaAvvento = {
        pagina: function () { manda({ tipo: 'pagina', pagina: pagina }) },
        casella: function (numero) { manda({ tipo: 'casella', casella: numero }) }
    }

    if (sito) window.contaAvvento.pagina()
})();
