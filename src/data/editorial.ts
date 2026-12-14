import {localized} from '@/lib/i18n';
import type { Article } from '@/types';
export const articles: Article[] = [
  {
    slug: 'materiali-naturali',
    title: localized({
      it: 'Il valore dei materiali naturali',
      en: 'The value of natural materials',
    }),
    category: localized({ it: 'Materia', en: 'Materials' }),
    summary: localized({
      it: 'Legno, tessuti e pietra: il carattere di una casa comincia dalle sue superfici.',
      en: 'Wood, textiles and stone: the character of a home begins with its surfaces.',
    }),
    date: '2026-11-12',
    image: '/images/journal-1.webp',
    productIds: ['p07', 'p19', 'p21'],
    sections: [
      {
        title: localized({
          it: 'Guardare prima di scegliere',
          en: 'Look before choosing',
        }),
        text: localized({
          it: 'Entrare in una stanza significa incontrare prima di tutto delle superfici. Il pavimento restituisce la luce, il tavolo invita ad appoggiare una mano, il tessuto della poltrona suggerisce come sedersi. I materiali naturali rendono questi incontri meno uniformi: una venatura cambia direzione, una pietra mostra una piccola cavità, il lino trattiene una piega. Non sono difetti da cancellare, ma caratteristiche da capire prima di scegliere. Osservare un campione in momenti diversi della giornata aiuta a distinguere il colore del materiale dall’effetto della luce che lo attraversa o lo illumina.',
          en: 'Entering a room means encountering surfaces first. The floor returns the light, a table invites you to rest a hand, and the fabric of an armchair suggests how to sit. Natural materials make these encounters less uniform: grain changes direction, a stone reveals a small cavity, and linen holds a crease. These are characteristics to understand before choosing rather than flaws to erase. Looking at a sample at different times of day helps separate the colour of the material from the effect of the light passing through it or falling onto it.',
        }),
      },
      {
        title: localized({ it: 'Il legno come struttura', en: 'Wood as structure' }),
        text: localized({
          it: 'Rovere, noce e frassino non raccontano la stessa storia. Il rovere ha una presenza leggibile e spesso una trama marcata; il noce introduce tonalità più profonde; il frassino può alleggerire una struttura con un disegno lineare. Conta anche il modo in cui il legno viene lavorato: uno spigolo netto, un bordo smussato e una superficie spazzolata producono sensazioni differenti. In una composizione domestica è utile scegliere una tonalità dominante e lasciare che gli altri legni la accompagnino, senza cercare una corrispondenza perfetta tra ogni elemento.',
          en: 'Oak, walnut and ash do not tell the same story. Oak has a clear presence and often a pronounced grain; walnut introduces deeper tones; ash can lighten a structure with a linear pattern. The way wood is worked matters too: a sharp edge, a rounded border and a brushed surface produce different sensations. In a domestic composition it helps to choose a dominant tone and let the other woods accompany it, without seeking a perfect match between every element. A little variation can make a room feel assembled over time.',
        }),
      },
      {
        title: localized({ it: 'Tessuti che accolgono', en: 'Textiles that welcome' }),
        text: localized({
          it: 'Lino e lana cambiano il modo in cui percepiamo una stanza. Un rivestimento in lino lascia leggere la trama e porta una leggerezza informale. La lana introduce una superficie più densa, utile per dare profondità a un tappeto o a una seduta. Accostare tessuti diversi nella stessa famiglia di colori permette di costruire ricchezza senza moltiplicare i motivi. Prima della scelta, consideriamo il contatto, la manutenzione e l’uso quotidiano: una casa vissuta ha esigenze diverse da una fotografia. Anche il tempo necessario alla cura fa parte del progetto.',
          en: 'Linen and wool change how we perceive a room. Linen upholstery reveals its weave and brings an informal lightness. Wool introduces a denser surface, useful for giving a rug or seat depth. Combining different textiles within the same colour family builds richness without multiplying patterns. Before choosing, consider touch, maintenance and everyday use: a lived-in home has different needs from a photograph. The time required for care is also part of the design. A beautiful surface should suit the habits of the people who will use it.',
        }),
      },
      {
        title: localized({ it: 'La pietra e il tempo', en: 'Stone and time' }),
        text: localized({
          it: 'Il travertino rende visibile il proprio carattere attraverso pori e variazioni di tono. Una superficie in pietra richiede attenzione ai liquidi, agli acidi e agli urti, secondo la finitura scelta. È utile pensare a questi aspetti come a un patto con l’oggetto, non come a un limite astratto. Il valore di un materiale naturale emerge quando forma, uso e cura trovano un equilibrio. Una stanza non ha bisogno di tutte le materie possibili: pochi accostamenti chiari, ripetuti con misura, possono creare una continuità calma e personale, stanza dopo stanza.',
          en: 'Travertine reveals its character through pores and variations in tone. A stone surface requires attention to liquids, acids and impacts, depending on its finish. It is useful to think of these considerations as an understanding with the object rather than an abstract limitation. The value of a natural material emerges when form, use and care find a balance. A room does not need every possible material: a few clear combinations, repeated with restraint, can create a calm and personal continuity throughout the home.',
        }),
      },
    ],
  },
  {
    slug: 'luce-e-atmosfera',
    title: localized({
      it: 'Luce e atmosfera negli spazi contemporanei',
      en: 'Light and atmosphere in contemporary spaces',
    }),
    category: localized({ it: 'Luce', en: 'Light' }),
    summary: localized({
      it: 'Tre livelli di luce per dare profondità e ritmo agli ambienti di ogni giorno.',
      en: 'Three layers of light to give everyday rooms depth and rhythm.',
    }),
    date: '2026-11-05',
    image: '/images/journal-2.webp',
    productIds: ['p13', 'p15', 'p16'],
    sections: [
      {
        title: localized({ it: 'Cominciare dal buio', en: 'Begin with darkness' }),
        text: localized({
          it: 'Per progettare la luce di una stanza conviene osservarla quando il sole è sceso. Quali superfici scompaiono? Dove si concentra lo sguardo? Quali gesti diventano difficili? Un solo punto luminoso al centro del soffitto può rendere visibile tutto, ma raramente racconta bene lo spazio. La luce diventa più interessante quando ha compiti diversi e lascia esistere anche le ombre. Non si tratta di aggiungere lampade ovunque: si tratta di capire dove la luce serve, che cosa deve illuminare e da quale altezza può farlo con maggiore naturalezza.',
          en: 'To plan the light in a room, observe it after the sun has gone down. Which surfaces disappear? Where does your eye settle? Which activities become difficult? One bright point in the centre of the ceiling may make everything visible, but it rarely describes the space well. Light becomes more interesting when it has different tasks and allows shadows to exist too. This does not mean adding lamps everywhere: it means understanding where light is needed, what it should illuminate and from which height it can do so naturally.',
        }),
      },
      {
        title: localized({ it: 'Una base diffusa', en: 'A diffuse foundation' }),
        text: localized({
          it: 'L’illuminazione ambientale costruisce la base. Può arrivare da una sospensione con diffusore, da una parete illuminata o da più sorgenti indirette. Il suo compito è permettere di muoversi e riconoscere gli elementi della stanza senza creare contrasti eccessivi. Le superfici chiare riflettono una parte della luce; quelle scure ne trattengono di più. Per questo la stessa lampada può produrre risultati differenti in ambienti diversi. Prima di scegliere una potenza, vale la pena considerare il colore delle pareti, l’altezza del soffitto e il contributo della luce naturale durante il giorno.',
          en: 'Ambient lighting builds the foundation. It may come from a pendant with a diffuser, an illuminated wall or several indirect sources. Its purpose is to let people move and recognise the elements of a room without excessive contrast. Light surfaces reflect some of the illumination; dark ones absorb more. The same lamp can therefore produce different results in different rooms. Before choosing an output, consider the wall colours, ceiling height and contribution of natural light during the day. The room itself is part of the lighting system.',
        }),
      },
      {
        title: localized({
          it: 'La luce vicina ai gesti',
          en: 'Light close to everyday tasks',
        }),
        text: localized({
          it: 'Leggere, cucinare e lavorare richiedono una luce più precisa. Una lampada da terra accanto alla poltrona o una sorgente orientabile sulla scrivania avvicinano la luce al compito senza dover illuminare tutta la stanza. È importante verificare la posizione della sorgente rispetto agli occhi e alle superfici riflettenti: una luce intensa può essere poco confortevole se abbaglia o si riflette sullo schermo. Il progetto parte dal gesto reale, dalla posizione del corpo e dall’area da illuminare. Le possibilità di regolazione aiutano a seguire esigenze che cambiano nel corso della giornata.',
          en: 'Reading, cooking and working need more precise illumination. A floor lamp beside an armchair or an adjustable source on a desk brings light close to the task without lighting the entire room. Check the source in relation to eyes and reflective surfaces: a bright light may be uncomfortable if it causes glare or reflects on a screen. The design begins with the real activity, the position of the body and the area that needs illumination. Adjustment makes it easier to follow needs that change throughout the day.',
        }),
      },
      {
        title: localized({ it: 'Dare profondità', en: 'Create depth' }),
        text: localized({
          it: 'La luce d’accento porta l’attenzione su una texture, un oggetto o un passaggio. Una parete inondata lateralmente rivela la propria superficie; una piccola lampada su una mensola crea un piano luminoso più basso. Alternare questi livelli produce profondità e permette di cambiare atmosfera senza spostare gli arredi. Anche la temperatura di colore va osservata insieme ai materiali, evitando accostamenti casuali. La composizione più riuscita non è necessariamente la più luminosa: è quella che accompagna con chiarezza ciò che facciamo e lascia allo sguardo un luogo dove riposare.',
          en: 'Accent light draws attention to a texture, object or passage. A wall lit from the side reveals its surface; a small lamp on a shelf creates a lower plane of light. Alternating these levels produces depth and lets the atmosphere change without moving furniture. Observe colour temperature alongside the materials, avoiding accidental combinations. The most successful composition is not necessarily the brightest: it is the one that clearly supports what we do and gives the eye somewhere to rest. Leave room for quiet as well as clarity.',
        }),
      },
    ],
  },
  {
    slug: 'casa-essenziale',
    title: localized({
      it: 'L’arte di creare una casa essenziale',
      en: 'The art of creating an essential home',
    }),
    category: localized({ it: 'Abitare', en: 'Living' }),
    summary: localized({
      it: 'Proporzioni, oggetti e spazio libero. L’essenziale è una scelta personale.',
      en: 'Proportions, objects and open space. Essential living is a personal choice.',
    }),
    date: '2026-10-28',
    image: '/images/journal-3.webp',
    productIds: ['p01', 'p10', 'p22'],
    sections: [
      {
        title: localized({ it: 'Partire dalla vita', en: 'Start with life' }),
        text: localized({
          it: 'Una casa essenziale non si riconosce dal numero di oggetti che contiene. Si riconosce dalla chiarezza con cui risponde alla vita di chi la abita. Prima di scegliere un tavolo o una poltrona, possiamo osservare come trascorriamo il tempo: dove leggiamo, dove appoggiamo le cose entrando, quante persone si siedono insieme. Queste domande producono una lista di necessità più utile di qualsiasi stile. Togliere diventa significativo quando libera un gesto o rende una stanza più facile da usare, non quando segue una regola astratta di vuoto.',
          en: 'An essential home is not defined by the number of objects it contains. It is defined by how clearly it responds to the lives of the people in it. Before choosing a table or armchair, observe how you spend your time: where you read, where you put things when entering, how many people sit together. These questions produce a list of needs more useful than any style. Removing something becomes meaningful when it frees a gesture or makes a room easier to use, rather than following an abstract rule of emptiness.',
        }),
      },
      {
        title: localized({ it: 'Misurare le relazioni', en: 'Measure relationships' }),
        text: localized({
          it: 'La proporzione riguarda il rapporto tra gli elementi, non soltanto le loro dimensioni. Un divano basso può far sembrare più alto il soffitto; un tappeto troppo piccolo può separare sedute che dovrebbero dialogare. Prima di acquistare, segnare a terra l’ingombro degli arredi aiuta a immaginare i passaggi e le distanze. È utile valutare la stanza da più punti di vista, compresa la posizione seduta. Lo spazio libero tra due oggetti non è ciò che avanza: è una parte della composizione, con un ruolo pratico e visivo preciso.',
          en: 'Proportion concerns the relationship between elements, not only their dimensions. A low sofa can make a ceiling feel taller; a rug that is too small can separate seats that should be in conversation. Before buying, mark furniture footprints on the floor to imagine passages and distances. Assess the room from several viewpoints, including a seated position. The free space between two objects is not simply what is left over: it is part of the composition, with a clear practical and visual role. Movement needs room as much as furniture does.',
        }),
      },
      {
        title: localized({ it: 'Scegliere cosa resta', en: 'Choose what stays' }),
        text: localized({
          it: 'La decorazione può raccontare una casa senza riempire ogni superficie. Un vaso, un libro aperto o un oggetto raccolto durante un viaggio acquistano presenza quando hanno spazio intorno. Raggruppare alcuni elementi e lasciare altri piani liberi crea un ritmo più leggibile di una distribuzione uniforme. Non occorre che tutto appartenga alla stessa famiglia: una differenza di epoca o materiale può rendere l’insieme più personale. Il criterio è il rapporto che abbiamo con gli oggetti e il modo in cui convivono, non la loro capacità di assomigliare a un catalogo.',
          en: 'Decoration can tell the story of a home without filling every surface. A vase, an open book or an object collected on a journey gains presence when it has space around it. Grouping a few elements and leaving other surfaces clear creates a more readable rhythm than an even distribution. Everything does not need to belong to the same family: a difference in period or material can make the whole feel more personal. The criterion is our relationship with the objects and how they live together, not their ability to resemble a catalogue.',
        }),
      },
      {
        title: localized({
          it: 'Lasciare spazio al cambiamento',
          en: 'Leave room for change',
        }),
        text: localized({
          it: 'La casa cambia con le abitudini, le stagioni e le persone. Una seduta leggera, un tavolino mobile o una luce orientabile permettono di adattare l’ambiente senza riprogettarlo da capo. Anche una palette contenuta può accogliere variazioni attraverso tessuti e piccoli oggetti. L’essenziale non coincide con l’immobilità: è una struttura abbastanza chiara da rendere possibili nuove combinazioni. Alla fine, la domanda più utile è semplice: questo spazio mi permette di vivere bene ciò che faccio ogni giorno? La risposta appartiene a chi lo abita, e può cambiare nel tempo.',
          en: 'A home changes with habits, seasons and people. A light chair, a movable side table or an adjustable lamp lets the room adapt without being redesigned from the beginning. A restrained palette can also welcome variation through textiles and small objects. Essential living does not mean standing still: it means a structure clear enough to allow new combinations. In the end, the most useful question is simple: does this space help me live well through the things I do every day? The answer belongs to the person living there, and it may change over time.',
        }),
      },
    ],
  },
];
export const readingTime = (article: Article, locale: import('@/types').Locale) =>
  Math.max(
    1,
    Math.ceil(
      article.sections
        .map((s) => s.text[locale])
        .join(' ')
        .split(/\s+/).length / 200,
    ),
  );
