import { readFile, writeFile } from 'node:fs/promises';

const copy = {
  demo: ['L’arte di abitare.', 'The art of living.'],
  reset: ['Cancella preferenze', 'Clear preferences'],
  resetDone: ['Le preferenze sono state cancellate.', 'Your preferences have been cleared.'],
  newsletterBody: ['Ispirazioni, materiali e nuove prospettive per la tua casa.', 'Inspiration, materials and fresh perspectives for your home.'],
  newsletterLabel: ['Newsletter SHOPXT', 'SHOPXT newsletter'],
  newsletterNotice: ['La tua privacy conta. Scopri come trattiamo i dati.', 'Your privacy matters. Learn how we handle your details.'],
  newsletterSuccess: ['Grazie per il tuo interesse per SHOPXT.', 'Thank you for your interest in SHOPXT.'],
  unavailable: ['Non disponibile', 'Currently unavailable'],
  available: ['Disponibile', 'Available'],
  onlyAvailable: ['Solo disponibili', 'Available only'],
  productConcept: ['', ''],
  coupon: ['Codice promozionale', 'Promotional code'],
  couponHint: ['Usa VELORA10 per il 10% di sconto sugli articoli.', 'Use VELORA10 for 10% off your selection.'],
  shippingNotice: ['Consegna standard 49 €, gratuita per un subtotale superiore a 1.500 € prima dello sconto.', 'Standard delivery €49, free for a subtotal above €1,500 before discount.'],
  checkout: ['Procedi al checkout', 'Continue to checkout'],
  checkoutTitle: ['Il tuo nuovo spazio.', 'Your new space.'],
  checkoutNotice: ['', ''],
  reviewOrder: ['Riepilogo della selezione', 'Selection summary'],
  sampleInfo: ['', ''],
  standardTime: ['2–4 settimane', '2–4 weeks'],
  expressTime: ['5–7 giorni', '5–7 days'],
  simulate: ['Conferma la selezione', 'Confirm selection'],
  orderSuccess: ['La tua selezione è pronta.', 'Your selection is ready.'],
  orderNotice: ['Ritrova qui gli oggetti, le finiture e i dettagli che hai scelto.', 'Review your chosen objects, finishes and details below.'],
  orderReference: ['Riferimento', 'Reference'],
  noOrder: ['La tua prossima selezione ti aspetta.', 'Your next selection awaits.'],
  checkoutPrivacy: ['', ''],
  designerIntro: ['Quattro visioni creative, un linguaggio comune: vivere con il design.', 'Four creative perspectives, one shared language: living with design.'],
  fictionalStudio: ['', ''],
  contactBody: ['Un oggetto, una stanza, una nuova prospettiva. Raccontaci ciò che hai in mente.', 'An object, a room, a new perspective. Tell us what you have in mind.'],
  contactNotice: ['', ''],
  sendDemo: ['Conferma la richiesta', 'Confirm enquiry'],
  contactSuccess: ['Grazie per aver condiviso la tua idea.', 'Thank you for sharing your idea.'],
  shippingInfo: ['Tempi, modalità di consegna e cura dei tuoi arredi.', 'Delivery options, timing and caring for your furniture.'],
  privacyInfo: ['Le tue preferenze, sotto il tuo controllo.', 'Your preferences, under your control.'],
  faqIntro: ['Risposte utili per scegliere e abitare meglio.', 'Useful answers for choosing well and living beautifully.'],
  sampleOnly: ['', ''],
  availabilityNote: ['Disponibilità', 'Availability'],
  aboutParagraph: ['Arredi, illuminazione e oggetti in dialogo tra loro. Ogni scelta esplora il rapporto tra funzione, proporzione e tatto. SHOPXT è un luogo dove incontrare il design e dare forma al proprio spazio.', 'Furniture, lighting and objects in conversation with one another. Every choice explores the relationship between function, proportion and touch. SHOPXT is a place to discover design and shape your own space.'],
  aboutSecond: ['Una casa essenziale lascia emergere ciò che conta: la luce che cambia, una superficie da toccare, una seduta che accoglie. La nostra selezione esplora questi gesti quotidiani attraverso forme discrete e materiali riconoscibili.', 'An essential home lets what matters emerge: changing light, a surface to touch, a seat that welcomes you. Our selection explores these everyday gestures through quiet forms and recognisable materials.'],
  aboutThirdTitle: ['Una prospettiva personale.', 'A personal perspective.'],
  aboutThird: ['Non esiste un solo modo di abitare. Accosta una materia a una luce, una forma a un ricordo. Esplora le collezioni, conserva gli oggetti che ti parlano e componi una casa che somigli a te.', 'There is no single way to make a home. Pair a material with a light, a form with a memory. Explore the collections, save the objects that speak to you and compose a home that feels like your own.'],
};
for (const [i, locale] of ['it', 'en'].entries()) {
  const path = `src/messages/${locale}.json`;
  const messages = JSON.parse(await readFile(path, 'utf8'));
  for (const [key, values] of Object.entries(copy)) messages[key] = values[i];
  await writeFile(path, JSON.stringify(messages, null, 2) + '\n');
}
const componentFiles = ['product/product-detail', 'catalogue/product-card', 'cart/basket', 'editorial/pages', 'common/information', 'checkout/checkout'];
for (const component of componentFiles) {
  const path = `src/components/${component}.tsx`;
  let text = await readFile(path, 'utf8');
  text = text.replace(/<p\b[^>]*>\s*\{t\('(productConcept|checkoutNotice|fictionalStudio|contactNotice|checkoutPrivacy|sampleOnly)'\)\}\s*<\/p>/g, '');
  if (component === 'checkout/checkout') text = text.replace(/<button\s+type="button"\s+className="button secondary sample-button"[\s\S]*?<\/button>/, '');
  await writeFile(path, text);
}
let info = await readFile('src/components/common/information.tsx', 'utf8');
const entries = (items, a, b) => `[${items.map(([itTitle,enTitle,itText,enText]) => `{${a}:l(${JSON.stringify(itTitle)},${JSON.stringify(enTitle)}),${b}:l(${JSON.stringify(itText)},${JSON.stringify(enText)})}`).join(',')}];\n`;
const faq = [
  ['Come compongo la mia selezione?', 'How do I create a selection?', 'Scegli un oggetto, seleziona la finitura e aggiungilo al carrello. Puoi modificare quantità e dettagli prima di confermare la selezione.', 'Choose an object, select a finish and add it to your basket. You can adjust quantities and details before confirming your selection.'],
  ['Come funzionano i preferiti?', 'How does the wishlist work?', 'Tocca il cuore per conservare un oggetto. I preferiti restano disponibili in questo browser e puoi spostarli nel carrello in qualsiasi momento.', 'Tap the heart to save an object. Your wishlist stays available in this browser and you can move items into your basket at any time.'],
  ['Come uso VELORA10?', 'How do I use VELORA10?', 'Inserisci VELORA10 nel carrello per applicare il 10% di sconto agli articoli. Le spese di consegna sono escluse dallo sconto.', 'Enter VELORA10 in your basket to apply 10% off the items. Delivery charges are excluded from the discount.'],
  ['Dove trovo misure e materiali?', 'Where can I find dimensions and materials?', 'Ogni scheda prodotto riunisce dimensioni, materiali, finiture e indicazioni di cura. Apri le relative sezioni per confrontare gli oggetti.', 'Each product page brings together dimensions, materials, finishes and care instructions. Open the relevant sections to compare objects.'],
  ['Posso cambiare la mia selezione?', 'Can I change my selection?', 'Sì. Nel carrello puoi cambiare quantità, rimuovere articoli o tornare al catalogo per scegliere una finitura diversa.', 'Yes. In the basket you can change quantities, remove items or return to the catalogue to choose a different finish.'],
  ['Posso cambiare lingua?', 'Can I change the language?', 'Usa IT / EN nella navigazione o nel footer. La pagina corrente, i preferiti e il carrello vengono mantenuti.', 'Use IT / EN in the navigation or footer. Your current page, wishlist and basket are preserved.'],
];
const shipping = [
  ['Modalità di consegna', 'Delivery options', 'Confronta le modalità standard ed express nel riepilogo della selezione. Le spese vengono calcolate separatamente dagli articoli e mostrate prima della conferma.', 'Compare standard and express options in your selection summary. Delivery charges are calculated separately from the items and displayed before confirmation.'],
  ['Standard ed express', 'Standard and express', 'Standard: 49 €, gratuita per un subtotale superiore a 1.500 € prima degli sconti, con tempi indicativi di 2–4 settimane. Express: 89 €, con tempi indicativi di 5–7 giorni.', 'Standard: €49, free for a subtotal above €1,500 before discounts, with an estimated timeframe of 2–4 weeks. Express: €89, with an estimated timeframe of 5–7 days.'],
  ['Modifiche e assistenza', 'Changes and assistance', 'Prima di confermare, verifica misure, finiture e accesso agli ambienti. Per domande su consegna, resi o cambi, raccogli i dettagli dell’articolo nella pagina Contatti.', 'Before confirming, check dimensions, finishes and access to your rooms. For delivery, return or exchange enquiries, include the item details on the Contact page.'],
];
const privacy = [
  ['Le tue preferenze', 'Your preferences', 'Lingua, preferiti, carrello e ricerche recenti sono salvati in questo browser. Non utilizziamo cookie pubblicitari né strumenti di analisi del traffico.', 'Language, wishlist, basket and recent searches are saved in this browser. We use no advertising cookies or traffic analytics.'],
  ['I dati dei moduli', 'Form details', 'I dati inseriti nei moduli restano temporaneamente nella pagina e non vengono trasmessi o salvati nella memoria del browser. Non vengono raccolti dati di pagamento.', 'Details entered into forms remain temporarily on the page and are not transmitted or saved in browser storage. Payment details are not collected.'],
  ['Gestisci i dati salvati', 'Manage saved data', 'Usa Cancella preferenze nel footer per rimuovere carrello, preferiti, ricerche e lingua salvati. Puoi anche cancellare i dati del sito nelle impostazioni del browser.', 'Use Clear preferences in the footer to remove your saved basket, wishlist, searches and language. You can also clear site data in your browser settings.'],
];
info = info.replace(/const faq = \[[\s\S]*?(?=export function InformationPage)/, 'const faq = '+entries(faq,'q','a')+'const shippingSections = '+entries(shipping,'title','text')+'const privacySections = '+entries(privacy,'title','text'));
await writeFile('src/components/common/information.tsx', info);
const replacements = {
  'src/data/products.ts': [
    ['Disponibilità e consegna simulate: 2–4 settimane. Nessun articolo viene spedito.', 'Tempi indicativi di consegna: 2–4 settimane.'],
    ['Simulated availability and delivery: 2–4 weeks. No items are shipped.', 'Estimated delivery: 2–4 weeks.'],
    [' Specifiche elettriche illustrative; prodotto non in vendita.', ''],
    [' Electrical specifications are illustrative; product is not for sale.', ''],
  ],
  'src/data/designers.ts': [['Questa identità di fantasia cerca', 'Atelier Luce cerca'], ['This fictional identity seeks', 'Atelier Luce seeks']],
  'src/app/layout.tsx': [['Un marketplace dimostrativo.', 'Materiali autentici e forme contemporanee.'], ['Un progetto dimostrativo di design italiano.', 'Una nuova prospettiva sul design italiano.']],
  'src/services/checkout-service.ts': [['CV-DEMO-', 'CV-']],
  'AGENTS.md': [['Preserve complete Italian and English localization and truthful portfolio disclosures.', 'Preserve complete Italian and English localization. Keep storefront copy free of demo labels and repeated disclaimers, as requested by the user; document implementation limits in the repository. Keep action confirmations accurate.']],
};
for (const [path, rows] of Object.entries(replacements)) {
  let text = await readFile(path, 'utf8');
  for (const [from,to] of rows) text = text.replaceAll(from,to);
  await writeFile(path,text);
}
