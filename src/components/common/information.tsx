'use client';
import {localized} from '@/lib/i18n';
import { useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useDemo } from '@/store/demo-store';
import { Breadcrumbs, Photo, TextLink } from './ui';
import type { MessageKey } from '@/lib/i18n';
import type { Localized } from '@/types';
const l = (it: string, en: string): Localized => localized({ it, en });
const faq = [
  {
    q: l('Come compongo la mia selezione?', 'How do I create a selection?'),
    a: l(
      'Scegli un oggetto, seleziona la finitura e aggiungilo al carrello. Puoi modificare quantità e dettagli prima di confermare la selezione.',
      'Choose an object, select a finish and add it to your basket. You can adjust quantities and details before confirming your selection.',
    ),
  },
  {
    q: l('Come funzionano i preferiti?', 'How does the wishlist work?'),
    a: l(
      'Tocca il cuore per conservare un oggetto. I preferiti restano disponibili in questo browser e puoi spostarli nel carrello in qualsiasi momento.',
      'Tap the heart to save an object. Your wishlist stays available in this browser and you can move items into your basket at any time.',
    ),
  },
  {
    q: l('Come uso SHOPXT10?', 'How do I use SHOPXT10?'),
    a: l(
      'Inserisci SHOPXT10 nel carrello per applicare il 10% di sconto agli articoli. Le spese di consegna sono escluse dallo sconto.',
      'Enter SHOPXT10 in your basket to apply 10% off the items. Delivery charges are excluded from the discount.',
    ),
  },
  {
    q: l(
      'Dove trovo misure e materiali?',
      'Where can I find dimensions and materials?',
    ),
    a: l(
      'Ogni scheda prodotto riunisce dimensioni, materiali, finiture e indicazioni di cura. Apri le relative sezioni per confrontare gli oggetti.',
      'Each product page brings together dimensions, materials, finishes and care instructions. Open the relevant sections to compare objects.',
    ),
  },
  {
    q: l('Posso cambiare la mia selezione?', 'Can I change my selection?'),
    a: l(
      'Sì. Nel carrello puoi cambiare quantità, rimuovere articoli o tornare al catalogo per scegliere una finitura diversa.',
      'Yes. In the basket you can change quantities, remove items or return to the catalogue to choose a different finish.',
    ),
  },
  {
    q: l('Posso cambiare lingua?', 'Can I change the language?'),
    a: l(
      'Usa IT / EN nella navigazione o nel footer. La pagina corrente, i preferiti e il carrello vengono mantenuti.',
      'Use IT / EN in the navigation or footer. Your current page, wishlist and basket are preserved.',
    ),
  },
];
const shippingSections = [
  {
    title: l('Modalità di consegna', 'Delivery options'),
    text: l(
      'Confronta le modalità standard ed express nel riepilogo della selezione. Le spese vengono calcolate separatamente dagli articoli e mostrate prima della conferma.',
      'Compare standard and express options in your selection summary. Delivery charges are calculated separately from the items and displayed before confirmation.',
    ),
  },
  {
    title: l('Standard ed express', 'Standard and express'),
    text: l(
      'Standard: 49 €, gratuita per un subtotale superiore a 1.500 € prima degli sconti, con tempi indicativi di 2–4 settimane. Express: 89 €, con tempi indicativi di 5–7 giorni.',
      'Standard: €49, free for a subtotal above €1,500 before discounts, with an estimated timeframe of 2–4 weeks. Express: €89, with an estimated timeframe of 5–7 days.',
    ),
  },
  {
    title: l('Modifiche e assistenza', 'Changes and assistance'),
    text: l(
      'Prima di confermare, verifica misure, finiture e accesso agli ambienti. Per domande su consegna, resi o cambi, raccogli i dettagli dell’articolo nella pagina Contatti.',
      'Before confirming, check dimensions, finishes and access to your rooms. For delivery, return or exchange enquiries, include the item details on the Contact page.',
    ),
  },
];
const privacySections = [
  {
    title: l('Le tue preferenze', 'Your preferences'),
    text: l(
      'Lingua, preferiti, carrello e ricerche recenti sono salvati in questo browser. Non utilizziamo cookie pubblicitari né strumenti di analisi del traffico.',
      'Language, wishlist, basket and recent searches are saved in this browser. We use no advertising cookies or traffic analytics.',
    ),
  },
  {
    title: l('I dati dei moduli', 'Form details'),
    text: l(
      'I dati inseriti nei moduli restano temporaneamente nella pagina e non vengono trasmessi o salvati nella memoria del browser. Non vengono raccolti dati di pagamento.',
      'Details entered into forms remain temporarily on the page and are not transmitted or saved in browser storage. Payment details are not collected.',
    ),
  },
  {
    title: l('Gestisci i dati salvati', 'Manage saved data'),
    text: l(
      'Usa Cancella preferenze nel footer per rimuovere carrello, preferiti, ricerche e lingua salvati. Puoi anche cancellare i dati del sito nelle impostazioni del browser.',
      'Use Clear preferences in the footer to remove your saved basket, wishlist, searches and language. You can also clear site data in your browser settings.',
    ),
  },
];
export function InformationPage({
  kind,
}: {
  kind: 'faq' | 'privacy' | 'shipping-returns';
}) {
  const { t, locale } = useDemo();
  const title = kind === 'shipping-returns' ? t('shipping') : t(kind);
  return (
    <div className="container page information-page">
      <Breadcrumbs items={[{ label: title }]} />
      <div className="page-intro">
        <h1>{title}</h1>
        <p>
          {t(
            kind === 'faq'
              ? 'faqIntro'
              : kind === 'privacy'
                ? 'privacyInfo'
                : 'shippingInfo',
          )}
        </p>
      </div>
      {kind === 'faq' ? (
        <div className="faq-list">
          {faq.map((row) => (
            <details data-tour="faq" key={row.q.en}>
              <summary>
                {row.q[locale]}
                <ChevronDown size={20} />
              </summary>
              <p>{row.a[locale]}</p>
            </details>
          ))}
        </div>
      ) : (
        <div className="prose">
          {(kind === 'privacy' ? privacySections : shippingSections).map(
            (s) => (
              <section
                data-tour={kind === 'privacy' ? 'privacy' : 'delivery'}
                key={s.title.en}
              >
                <h2>{s.title[locale]}</h2>
                <p>{s.text[locale]}</p>
              </section>
            ),
          )}
        </div>
      )}
      <TextLink href="/contact/">{t('contact')}</TextLink>
    </div>
  );
}
export function ContactPage() {
  const { t } = useDemo();
  const [data, setData] = useState({
    firstName: '',
    email: '',
    category: 'productEnquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, MessageKey>>({});
  const [done, setDone] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  return (
    <div className="container page contact-page">
      <Breadcrumbs items={[{ label: t('contact') }]} />
      <div className="contact-layout">
        <div className="contact-copy">
          <h1>{t('contactTitle')}</h1>
          <p className="lead">{t('contactBody')}</p>
          <p className="small muted">{t('demoNotice')}</p>
          <Photo src="/images/studio.webp" alt={t('photoStudio')} />
        </div>
        <div className="contact-form">
          {done ? (
            <div className="success-panel" role="status">
              <h2>{t('contactSuccess')}</h2>
              <TextLink href="/shop/">{t('continueShopping')}</TextLink>
            </div>
          ) : (
            <form
              noValidate
              ref={form}
              onSubmit={(e) => {
                e.preventDefault();
                const next: Record<string, MessageKey> = {};
                if (!data.firstName.trim()) next.firstName = 'required';
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
                  next.email = 'invalidEmail';
                if (data.message.trim().length < 10)
                  next.message = 'messageTooShort';
                setErrors(next);
                if (Object.keys(next).length) {
                  requestAnimationFrame(() =>
                    document
                      .getElementById(`contact-${Object.keys(next)[0]}`)
                      ?.focus(),
                  );
                  return;
                }
                setData({
                  firstName: '',
                  email: '',
                  category: 'productEnquiry',
                  message: '',
                });
                setDone(true);
              }}
            >
              {(['firstName', 'email'] as const).map((key) => (
                <label className="field" key={key}>
                  {t(key)}
                  <input
                    id={`contact-${key}`}
                    aria-label={t(key)}
                    type={key === 'email' ? 'email' : 'text'}
                    autoComplete="off"
                    value={data[key]}
                    required
                    maxLength={150}
                    onChange={(e) =>
                      setData((d) => ({ ...d, [key]: e.target.value }))
                    }
                    aria-invalid={!!errors[key]}
                    aria-describedby={
                      errors[key] ? `contact-error-${key}` : undefined
                    }
                  />
                  {errors[key] && (
                    <span className="error small" id={`contact-error-${key}`}>
                      {t(errors[key])}
                    </span>
                  )}
                </label>
              ))}
              <label data-tour="contact" className="field">
                {t('enquiryCategory')}
                <select
                  value={data.category}
                  onChange={(e) =>
                    setData((d) => ({ ...d, category: e.target.value }))
                  }
                >
                  {(
                    [
                      'productEnquiry',
                      'interiorEnquiry',
                      'deliveryEnquiry',
                      'generalEnquiry',
                    ] as const
                  ).map((k) => (
                    <option key={k} value={k}>
                      {t(k)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="field">
                {t('message')}
                <textarea
                  aria-label={t('message')}
                  id="contact-message"
                  value={data.message}
                  maxLength={3000}
                  rows={6}
                  required
                  onChange={(e) =>
                    setData((d) => ({ ...d, message: e.target.value }))
                  }
                  aria-invalid={!!errors.message}
                  aria-describedby={
                    errors.message ? 'contact-error-message' : undefined
                  }
                />
                {errors.message && (
                  <span className="error small" id="contact-error-message">
                    {t(errors.message)}
                  </span>
                )}
              </label>
              {Object.keys(errors).length > 0 && (
                <p role="alert" className="error">
                  {t('formErrors')}
                </p>
              )}
              <button className="button full" type="submit">
                {t('sendDemo')}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
