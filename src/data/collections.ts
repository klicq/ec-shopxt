import {localized} from '@/lib/i18n';
import type { Collection } from '@/types';
export const collections: Collection[] = [
  {
    slug: 'materia-naturale',
    name: localized({ it: 'Materia Naturale', en: 'Natural Matter' }),
    subtitle: localized({
      it: 'La bellezza dell’essenziale.',
      en: 'The beauty of essentials.',
    }),
    description: localized({
      it: 'Legno, pietra e tessuti naturali. Una collezione che lascia parlare le superfici e restituisce al quotidiano il piacere della materia.',
      en: 'Wood, stone and natural textiles. A collection that lets surfaces speak and brings the pleasure of material back to everyday life.',
    }),
    image: '/images/materia.webp',
    productIds: ['p04', 'p07', 'p08', 'p11', 'p19', 'p21', 'p23'],
    sections: [
      {
        title: localized({ it: 'La trama del tempo', en: 'The texture of time' }),
        text: localized({
          it: 'Il rovere conserva il ritmo delle venature, il travertino rivela cavità e sfumature. Le differenze diventano parte del disegno: ogni superficie invita a guardare più da vicino, senza chiedere di essere perfetta.',
          en: 'Oak preserves the rhythm of its grain; travertine reveals small cavities and subtle tones. Differences become part of the design: each surface invites a closer look without needing to be perfect.',
        }),
      },
      {
        title: localized({ it: 'Una casa da toccare', en: 'A home to touch' }),
        text: localized({
          it: 'Il lino accanto alla pietra, la lana vicino al legno: il contrasto tra superfici rende una stanza più ricca senza aggiungere rumore. Le forme restano semplici, per lasciare spazio alla luce e ai gesti di ogni giorno.',
          en: 'Linen beside stone, wool next to wood: contrasting surfaces enrich a room without adding noise. Forms remain simple, leaving space for light and everyday gestures.',
        }),
      },
    ],
  },
  {
    slug: 'luce-e-forma',
    name: localized({ it: 'Luce e Forma', en: 'Light & Form' }),
    subtitle: localized({
      it: 'La luce disegna lo spazio.',
      en: 'Light shapes the room.',
    }),
    description: localized({
      it: 'Sospensioni leggere, volumi scultorei e riflessi misurati. La luce diventa un materiale con cui abitare.',
      en: 'Light pendants, sculptural volumes and measured reflections. Light becomes a material to live with.',
    }),
    image: '/images/journal-2.webp',
    productIds: ['p13', 'p14', 'p15', 'p16', 'p17', 'p18'],
    sections: [
      {
        title: localized({ it: 'Oltre il punto luce', en: 'Beyond a single light' }),
        text: localized({
          it: 'Una stanza cambia quando la luce arriva da altezze diverse. Una sospensione riunisce il tavolo, una lampada da terra rende intimo un angolo, un’applique accompagna il movimento. Ogni sorgente ha un compito preciso.',
          en: 'A room changes when light arrives from different heights. A pendant brings a table together, a floor lamp makes a corner intimate, and a wall light accompanies movement. Each source has a particular role.',
        }),
      },
      {
        title: localized({ it: 'Ombre che accolgono', en: 'Welcoming shadows' }),
        text: localized({
          it: 'Vetro opalino, lino e metallo filtrano la luce in modi differenti. Le ombre non vengono cancellate: lasciano riposare lo sguardo e danno profondità agli oggetti. Questa selezione esplora l’equilibrio tra presenza e discrezione.',
          en: 'Opal glass, linen and metal filter light in different ways. Shadows are not erased: they let the eye rest and give objects depth. This selection explores the balance between presence and discretion.',
        }),
      },
    ],
  },
  {
    slug: 'abitare-contemporaneo',
    name: localized({ it: 'Abitare Contemporaneo', en: 'Contemporary Living' }),
    subtitle: localized({ it: 'Forme aperte alla vita.', en: 'Forms open to life.' }),
    description: localized({
      it: 'Arredi dalle proporzioni calme, pensati per spazi che cambiano. Il comfort incontra un linguaggio architettonico essenziale.',
      en: 'Furniture with calm proportions, considered for changing spaces. Comfort meets an essential architectural language.',
    }),
    image: '/images/contemporary.webp',
    productIds: [
      'p01',
      'p02',
      'p03',
      'p05',
      'p06',
      'p09',
      'p10',
      'p12',
      'p20',
      'p22',
      'p24',
    ],
    sections: [
      {
        title: localized({ it: 'Il centro della stanza', en: 'The centre of the room' }),
        text: localized({
          it: 'Il divano è un paesaggio quotidiano: una pausa, una conversazione, un libro. Volumi bassi e sedute generose costruiscono un luogo accogliente senza chiudere lo spazio intorno.',
          en: 'The sofa is an everyday landscape: a pause, a conversation, a book. Low volumes and generous seats create a welcoming place without closing off the surrounding space.',
        }),
      },
      {
        title: localized({
          it: 'Proporzioni in dialogo',
          en: 'Proportions in conversation',
        }),
        text: localized({
          it: 'Una consolle sottile risponde a un tavolo pieno, una sedia leggera accompagna una poltrona morbida. Gli oggetti non devono essere uguali per convivere: bastano un ritmo comune e il giusto spazio tra loro.',
          en: 'A slim console answers a substantial table; a light chair accompanies a soft armchair. Objects do not need to match to live together: a shared rhythm and the right space between them are enough.',
        }),
      },
    ],
  },
];
