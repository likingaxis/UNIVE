# LearnHarness — Idee di estensione

[Repository LearnHarness su GitHub](https://github.com/amosblomqvist/learnharness)

## Schemi SVG nella chat

Durante una lezione vorrei poter chiedere al tutor di disegnare uno schema, per esempio una topologia di rete, e vederlo direttamente nella risposta. Il plugin integrato **Rich Code Blocks** visualizza già diagrammi TikZ come SVG. Un plugin dedicato potrebbe accettare SVG generati direttamente dal tutor, validarli e aggiungere un pulsante per scaricare il file e riusarlo in Obsidian. [Rich Code Blocks](https://github.com/amosblomqvist/learnharness/blob/main/plugins/rich-code-blocks/README.md)

## Condivisione della sessione in diretta

Io conduco la lezione e rispondo al tutor dal mio PC. Un amico apre un link privato nel browser e segue in sola lettura la conversazione, comprese le domande, gli schemi e il testo mentre viene generato.

Un prototipo via plugin potrebbe leggere a brevi intervalli lo stato della sessione aperta e inoltrare solo il contenuto visibile al partecipante. Per seguire direttamente il flusso della sessione anche quando cambio schermata, si potrebbe aggiungere un’API pubblica a LearnHarness. [API dei plugin](https://github.com/amosblomqvist/learnharness/blob/main/docs/plugin-authoring.md#custom-top-bar-controls) · [Architettura dello streaming](https://github.com/amosblomqvist/learnharness/blob/main/docs/architecture.md#storage-and-notifications)

Per collegarsi da casa, l’amico potrebbe raggiungere la pagina ospitata sul mio PC tramite una rete privata oppure usare un link web servito da un servizio esterno che inoltra gli aggiornamenti. In entrambi i casi il tutor gira sul mio PC e LearnHarness resta aperto durante la lezione.
