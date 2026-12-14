import {localized} from '@/lib/i18n';
import type { Designer } from '@/types';
export const designers: Designer[] = [
  {
    slug: 'studio-forma',
    name: 'Studio Forma',
    image: '/images/studio.webp',
    introduction: localized({
      it: 'Un dialogo tra corpo, oggetto e architettura. Studio Forma esplora le proporzioni che rendono naturale un gesto quotidiano.',
      en: 'A dialogue between body, object and architecture. Studio Forma explores the proportions that make an everyday gesture feel natural.',
    }),
    philosophy: localized({
      it: 'La forma nasce da una domanda semplice: come verrà vissuto questo oggetto? Schienali avvolgenti, sedute raccolte e strutture leggibili traducono la risposta in un linguaggio sobrio. Studio Forma mette al centro l’esperienza dello spazio.',
      en: 'Form begins with a simple question: how will this object be lived with? Embracing backs, intimate seats and readable structures translate the answer into a restrained language. Studio Forma puts the experience of space first.',
    }),
    materials: localized({
      it: 'Rovere, noce, frassino e rivestimenti naturali. La struttura resta visibile e i materiali si incontrano senza nascondere le loro differenze.',
      en: 'Oak, walnut, ash and natural upholstery. Structure remains visible and materials meet without hiding their differences.',
    }),
  },
  {
    slug: 'materia',
    name: 'Materia',
    image: '/images/materia.webp',
    introduction: localized({
      it: 'La superficie è il punto di partenza. Materia esplora il carattere del legno, della pietra e della ceramica.',
      en: 'The surface is the starting point. Materia explores the character of wood, stone and ceramic.',
    }),
    philosophy: localized({
      it: 'Una venatura, una porosità, il bordo di un vaso: il dettaglio materiale suggerisce il disegno. Materia raccoglie oggetti essenziali che invitano a un rapporto tattile con la casa.',
      en: 'A grain, a porous surface, the edge of a vase: material detail suggests the design. Materia brings together essential objects that invite a tactile relationship with home.',
    }),
    materials: localized({
      it: 'Travertino, rovere, lino e ceramica opaca. Toni minerali e superfici aperte rendono ogni composizione più personale.',
      en: 'Travertine, oak, linen and matte ceramic. Mineral tones and open surfaces make each composition more personal.',
    }),
  },
  {
    slug: 'atelier-luce',
    name: 'Atelier Luce',
    image: '/images/journal-2.webp',
    introduction: localized({
      it: 'La luce come presenza discreta. Atelier Luce immagina piccoli paesaggi luminosi per gli spazi contemporanei.',
      en: 'Light as a discreet presence. Atelier Luce imagines small illuminated landscapes for contemporary spaces.',
    }),
    philosophy: localized({
      it: 'Ogni lampada mette in relazione una sorgente, una superficie e un’ombra. Atelier Luce cerca un equilibrio tra la bellezza dell’oggetto spento e l’atmosfera che crea quando si accende.',
      en: 'Each lamp connects a source, a surface and a shadow. Atelier Luce seeks a balance between the beauty of an unlit object and the atmosphere it creates when switched on.',
    }),
    materials: localized({
      it: 'Vetro opalino, ottone, metallo e lino. Diffusori e riflettori trasformano una sorgente puntuale in una luce da abitare.',
      en: 'Opal glass, brass, metal and linen. Diffusers and reflectors transform a single source into a light to live with.',
    }),
  },
  {
    slug: 'velora-editions',
    name: 'SHOPXT Editions',
    image: '/images/contemporary.webp',
    introduction: localized({
      it: 'Oggetti che costruiscono un insieme. SHOPXT Editions mette in relazione comfort, ritmo e misura.',
      en: 'Objects that build a whole. SHOPXT Editions connects comfort, rhythm and proportion.',
    }),
    philosophy: localized({
      it: 'Un pouf può spostarsi, un tappeto può definire una stanza, uno specchio può aprire una prospettiva. Questa collezione parte dalla libertà di comporre una casa che cambia con chi la vive.',
      en: 'A pouf can move, a rug can define a room, a mirror can open a perspective. This collection begins with the freedom to compose a home that changes with the people living in it.',
    }),
    materials: localized({
      it: 'Lana, bouclé, noce e pietra. Superfici morbide e volumi definiti si alternano per dare profondità all’ambiente.',
      en: 'Wool, bouclé, walnut and stone. Soft surfaces alternate with defined volumes to give a room depth.',
    }),
  },
];
