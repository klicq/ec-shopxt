'use client';
import { useRouter } from 'next/navigation';
import GuidedTour, { type Stop } from './GuidedTour';

function stops(it: boolean): Stop[] {
  const t = (en: string, italian: string) => (it ? italian : en);
  return [
    {
      chapter: t('Inspiration', 'Ispirazione'),
      target: 'look',
      route: '/',
      title: t('Shop the room', 'Acquista l’ambiente'),
      text: t(
        'Each piece in this setting has its own product link. A customer can identify the Modulo sofa without knowing its name.',
        'Ogni elemento ha una scheda dedicata. Il cliente può individuare il divano Modulo anche senza conoscerne il nome.',
      ),
    },
    {
      chapter: t('Inspiration', 'Ispirazione'),
      target: 'categories',
      route: '/',
      title: t('Browse by category', 'Esplora per categoria'),
      text: t(
        'Start with furniture, lighting or accessories to narrow the catalogue to one part of a room.',
        'Parti da mobili, illuminazione o accessori per limitare la ricerca a una parte dell’ambiente.',
      ),
    },
    {
      chapter: t('Inspiration', 'Ispirazione'),
      target: 'collection',
      route: '/collections/abitare-contemporaneo/',
      title: t('Shop a collection', 'Scopri una collezione'),
      text: t(
        'A collection groups coordinated pieces in one setting. Follow the product links or continue to related collections.',
        'Una collezione riunisce arredi coordinati nello stesso ambiente. Apri le schede o passa alle collezioni correlate.',
      ),
    },
    {
      chapter: t('Inspiration', 'Ispirazione'),
      target: 'designer',
      route: '/designers/studio-forma/',
      title: t('Explore a designer’s work', 'Conosci il designer'),
      text: t(
        'The designer profile brings together the studio’s background and pieces from its catalogue.',
        'Il profilo presenta la storia dello studio e riunisce le sue creazioni in catalogo.',
      ),
    },
    {
      chapter: t('Inspiration', 'Ispirazione'),
      target: 'journal',
      route: '/journal/materiali-naturali/',
      title: t('Read the design journal', 'Leggi il giornale'),
      text: t(
        'The journal connects advice about materials and interiors with pieces customers can explore in the shop.',
        'Il giornale collega i consigli su materiali e interni agli articoli disponibili nel negozio.',
      ),
    },
    {
      chapter: t('Inspiration', 'Ispirazione'),
      target: 'about',
      route: '/about/',
      title: t('Get to know the brand', 'Conosci il marchio'),
      text: t(
        'The About page explains the approach to selecting pieces for SHOPXT.',
        'La pagina dedicata a SHOPXT racconta i criteri con cui vengono scelti gli arredi.',
      ),
    },
    {
      chapter: t('Discovery', 'Ricerca'),
      target: 'search',
      route: '/',
      title: t('Start a search', 'Avvia una ricerca'),
      text: t(
        'Open search from the navigation. Choose a suggestion or reuse a recent query. Search history can be cleared here.',
        'Apri la ricerca dal menu. Scegli un suggerimento o una ricerca recente. Qui puoi anche cancellare la cronologia.',
      ),
    },
    {
      chapter: t('Discovery', 'Ricerca'),
      target: 'results',
      route: '/',
      title: t('Preview matching pieces', 'Anteprima dei risultati'),
      text: t(
        'A search for Modulo shows matching pieces with prices and designers. Open one directly or see all results.',
        'La ricerca di Modulo mostra articoli, prezzi e designer. Apri una scheda o consulta tutti i risultati.',
      ),
    },
    {
      chapter: t('Discovery', 'Ricerca'),
      target: 'new',
      route: '/shop/new/',
      title: t('See new arrivals', 'Scopri le novità'),
      text: t(
        'The new arrivals section collects recent additions across categories. Sort them to compare the latest pieces.',
        'La sezione novità raccoglie gli ultimi arrivi di tutte le categorie. Ordina i risultati per confrontarli.',
      ),
    },
    {
      chapter: t('Discovery', 'Ricerca'),
      target: 'filters',
      route: '/shop/',
      title: t('Refine the list', 'Affina la selezione'),
      text: t(
        'Combine price, category, designer, material and color with new or available items. Remove one filter or clear the set.',
        'Combina prezzo, categoria, designer, materiale e colore con novità e disponibilità. Rimuovi un filtro o azzerali tutti.',
      ),
    },
    {
      chapter: t('Discovery', 'Ricerca'),
      target: 'more',
      route: '/shop/',
      title: t('Load more results', 'Mostra altri risultati'),
      text: t(
        'Reveal the next group of products while keeping the current filters and sort order.',
        'Carica il gruppo successivo di prodotti mantenendo i filtri e l’ordinamento correnti.',
      ),
    },
    {
      chapter: t('Discovery', 'Ricerca'),
      target: 'catalogue',
      route: '/shop/furniture/',
      title: t('Compare furniture', 'Confronta gli arredi'),
      text: t(
        'The furniture catalogue brings related pieces together. Shoppers can filter by designer or material and sort the results by price.',
        'Il catalogo riunisce gli arredi. Si può filtrare per designer o materiale e ordinare i risultati per prezzo.',
      ),
    },
    {
      chapter: t('Discovery', 'Ricerca'),
      target: 'modulo',
      route: '/shop/furniture/',
      title: t('Shortlist a sofa', 'Salva un divano'),
      text: t(
        'The Modulo card pairs the design with its price. The heart saves it for comparison with other pieces later.',
        'La scheda di Modulo affianca design e prezzo. Il cuore salva il divano per confrontarlo con altri arredi.',
      ),
    },
    {
      chapter: t('Discovery', 'Ricerca'),
      target: 'quick',
      route: '/shop/furniture/',
      title: t(
        'Compare without leaving the list',
        'Confronta senza cambiare pagina',
      ),
      text: t(
        'Quick view lets shoppers check the description and price, choose a finish and add a piece directly from the catalogue.',
        'La vista rapida mostra descrizione e prezzo. Permette di scegliere la finitura e aggiungere l’articolo dal catalogo.',
      ),
    },
    {
      chapter: t('Product', 'Prodotto'),
      target: 'gallery',
      route: '/product/modulo-sofa/',
      title: t('Inspect every angle', 'Osserva ogni angolazione'),
      text: t(
        'Choose another image from the thumbnails or enlarge the main photo to examine the design.',
        'Scegli un’altra immagine dalle miniature o ingrandisci la foto principale per esaminare il prodotto.',
      ),
    },
    {
      chapter: t('Product', 'Prodotto'),
      target: 'finish',
      route: '/product/modulo-sofa/',
      title: t('Choose a finish', 'Scegli la finitura'),
      text: t(
        'The swatches show which finishes are available. Each choice identifies the material that will appear in the basket.',
        'I campioni mostrano le finiture disponibili. La scelta identifica il materiale del prodotto da aggiungere al carrello.',
      ),
    },
    {
      chapter: t('Product', 'Prodotto'),
      target: 'dimensions',
      route: '/product/modulo-sofa/',
      title: t('Measure before ordering', 'Misura prima di ordinare'),
      text: t(
        'Expand the specifications to check dimensions and weight against the room and access route.',
        'Apri le specifiche e confronta dimensioni e peso con lo spazio disponibile e gli accessi.',
      ),
    },
    {
      chapter: t('Product', 'Prodotto'),
      target: 'care',
      route: '/product/modulo-sofa/',
      title: t('Plan for everyday use', 'Verifica la manutenzione'),
      text: t(
        'Open the material and care notes, then check delivery guidance or browse related designs below.',
        'Apri le note su materiali e cura, poi verifica le indicazioni di consegna o esplora i prodotti correlati.',
      ),
    },
    {
      chapter: t('Product', 'Prodotto'),
      target: 'purchase',
      route: '/product/modulo-sofa/',
      title: t('Check availability', 'Controlla la disponibilità'),
      text: t(
        'Customers can check the selected finish and quantity before adding the sofa to their basket.',
        'Prima di aggiungere il divano al carrello, il cliente può verificare finitura e quantità.',
      ),
    },
    {
      chapter: t('Saved items', 'Preferiti'),
      target: 'wishlist',
      route: '/wishlist/',
      title: t('Return to a shortlist', 'Torna ai preferiti'),
      text: t(
        'This sample wishlist lets shoppers compare saved pieces, move an available item to the basket or clear the list.',
        'Questa lista di esempio mostra come confrontare i preferiti, spostare un prodotto disponibile nel carrello o svuotare la lista.',
      ),
    },
    {
      chapter: t('Saved items', 'Preferiti'),
      target: 'drawer',
      route: '/cart/',
      title: t('Check the mini basket', 'Controlla il mini carrello'),
      text: t(
        'Adding a piece opens a side panel. Customers can check the selection, review the full basket or go straight to checkout.',
        'Aggiungendo un prodotto si apre il pannello laterale. Puoi controllare la selezione, aprire il carrello o andare alla cassa.',
      ),
    },
    {
      chapter: t('Saved items', 'Preferiti'),
      target: 'amount',
      route: '/cart/',
      title: t('Adjust a basket line', 'Modifica il carrello'),
      text: t(
        'Change the quantity or remove a piece before checking the total. This example uses a separate basket.',
        'Cambia la quantità o rimuovi un articolo prima di verificare il totale. L’esempio usa un carrello separato.',
      ),
    },
    {
      chapter: t('Saved items', 'Preferiti'),
      target: 'coupon',
      route: '/cart/',
      title: t('Apply a promotional code', 'Applica un codice promozionale'),
      text: t(
        'The demo code SHOPXT10 discounts the merchandise by 10%. Invalid codes show an error and applied codes can be removed.',
        'Il codice demo SHOPXT10 sconta la merce del 10%. I codici errati mostrano un avviso e puoi rimuovere lo sconto.',
      ),
    },
    {
      chapter: t('Saved items', 'Preferiti'),
      target: 'basket',
      route: '/cart/',
      title: t('Review the total', 'Verifica il totale'),
      text: t(
        'This example basket includes one sofa. The summary shows delivery and the order total, leaving your own basket untouched.',
        'Il carrello di esempio contiene un divano. Il riepilogo mostra consegna e totale, senza modificare il tuo carrello.',
      ),
    },
    {
      chapter: t('Checkout', 'Cassa'),
      target: 'checkout',
      route: '/checkout/',
      title: t('From address to review', 'Dall’indirizzo al riepilogo'),
      text: t(
        'Checkout separates delivery details, shipping and final review so the customer can check the order before confirming. No order is placed here.',
        'Indirizzo, spedizione e riepilogo sono separati per controllare l’ordine prima della conferma. La visita non invia ordini.',
      ),
    },
    {
      chapter: t('Checkout', 'Cassa'),
      target: 'address',
      route: '/checkout/',
      title: t('Check the destination', 'Verifica la destinazione'),
      text: t(
        'The form checks required details, email and postal code. This example uses a fictional address.',
        'Il modulo controlla campi obbligatori, email e codice postale. L’esempio usa un indirizzo fittizio.',
      ),
    },
    {
      chapter: t('Checkout', 'Cassa'),
      target: 'shipping',
      route: '/checkout/',
      title: t('Compare delivery methods', 'Confronta le spedizioni'),
      text: t(
        'Standard and express options show the shipping cost before the customer reaches final review.',
        'Le opzioni standard ed espressa mostrano il costo di spedizione prima della verifica finale.',
      ),
    },
    {
      chapter: t('Checkout', 'Cassa'),
      target: 'review',
      route: '/checkout/',
      title: t('Review before confirming', 'Verifica prima di confermare'),
      text: t(
        'Check the address, shipping method, items and final total. Customers can return to earlier steps to correct details.',
        'Controlla indirizzo, spedizione, articoli e totale. Puoi tornare ai passaggi precedenti per correggere i dati.',
      ),
    },
    {
      chapter: t('Checkout', 'Cassa'),
      target: 'confirmation',
      route: '/order-confirmation/',
      title: t('Recognize the confirmation', 'Riconosci la conferma'),
      text: t(
        'This sample reference and summary show the demo confirmation. The tour creates no order and collects no payment.',
        'Il riferimento e il riepilogo mostrano una conferma dimostrativa. La visita non crea ordini e non accetta pagamenti.',
      ),
    },
    {
      chapter: t('Support', 'Assistenza'),
      target: 'delivery',
      route: '/shipping-returns/',
      title: t('Check shipping and returns', 'Spedizioni e resi'),
      text: t(
        'Review the store’s shipping and returns information before planning a delivery or a return.',
        'Consulta le informazioni sulle spedizioni e sui resi prima di organizzare una consegna o una restituzione.',
      ),
    },
    {
      chapter: t('Support', 'Assistenza'),
      target: 'faq',
      route: '/faq/',
      title: t('Get a quick answer', 'Trova una risposta'),
      text: t(
        'Open the questions customers ask about products, shopping and delivery.',
        'Apri le domande frequenti sui prodotti, sugli acquisti e sulle consegne.',
      ),
    },
    {
      chapter: t('Support', 'Assistenza'),
      target: 'contact',
      route: '/contact/',
      title: t('Prepare a question', 'Prepara una domanda'),
      text: t(
        'Pick a subject and add contact details and a message. The form validates the fields and shows a local confirmation.',
        'Scegli l’argomento e aggiungi recapiti e messaggio. Il modulo controlla i campi e mostra una conferma locale.',
      ),
    },
    {
      chapter: t('Support', 'Assistenza'),
      target: 'newsletter',
      route: '/',
      title: t('Preview newsletter signup', 'Anteprima della newsletter'),
      text: t(
        'The newsletter form checks an email address and shows a demo confirmation. It creates no live subscription.',
        'Il modulo verifica l’indirizzo email e mostra una conferma dimostrativa. Non attiva iscrizioni reali.',
      ),
    },
    {
      chapter: t('Support', 'Assistenza'),
      target: 'privacy',
      route: '/privacy/',
      title: t('Read about local data', 'Consulta la privacy'),
      text: t(
        'The privacy page explains how the demonstration treats browser data and form entries.',
        'La pagina privacy descrive come la demo gestisce i dati nel browser e quelli inseriti nei moduli.',
      ),
    },
    {
      chapter: t('Support', 'Assistenza'),
      target: 'prefs',
      route: '/privacy/',
      title: t('Choose language and preferences', 'Scegli lingua e preferenze'),
      text: t(
        'Choose your language. Clearing preferences asks for confirmation before removing the saved language, basket, wishlist and searches.',
        'Passa dall’italiano all’inglese. Per cancellare lingua, carrello, preferiti e ricerche salvati viene chiesta conferma.',
      ),
    },
  ];
}

const english = stops(false),
  italian = stops(true);
export function ProductTour({
  it,
  preview,
}: {
  it: boolean;
  preview: (value: string) => void;
}) {
  const router = useRouter();
  function visit(step: Stop | null) {
    preview(step?.target || '');
    if (!step?.route) return;
    if (location.pathname + location.search !== step.route)
      router.replace(step.route, { scroll: false });
  }
  return (
    <GuidedTour
      floating
      name="SHOPXT"
      italian={it}
      visit={visit}
      steps={it ? italian : english}
      intro={
        it
          ? 'Esplora gli ambienti, cerca nel catalogo e verifica un ordine di esempio o scegli una funzione qui sopra. I tuoi articoli restano invariati.'
          : 'Explore rooms, search the catalogue and review a sample order, or pick a feature above. Your saved items stay intact.'
      }
    />
  );
}
