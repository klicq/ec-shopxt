import { products } from '@/data/products';
import { collections } from '@/data/collections';
import { designers } from '@/data/designers';
import { articles } from '@/data/editorial';
import { messages,phrase } from '@/lib/i18n';
import type { Locale } from '@/types';
export const routes = [
  'shop',
  'shop/furniture',
  'shop/lighting',
  'shop/accessories',
  'shop/new',
  'collections',
  'designers',
  'journal',
  'wishlist',
  'cart',
  'checkout',
  'order-confirmation',
  'about',
  'contact',
  'shipping-returns',
  'faq',
  'privacy',
  ...products.map((p) => `product/${p.slug}`),
  ...collections.map((c) => `collections/${c.slug}`),
  ...designers.map((d) => `designers/${d.slug}`),
  ...articles.map((a) => `journal/${a.slug}`),
];
export function pageMeta(path: string, locale: Locale = 'it') {
  const t = messages[locale];
  if (!path)
    return {
      title:
        locale === 'it'
          ? 'SHOPXT | Design italiano e arredi contemporanei'
          : 'SHOPXT | '+phrase(locale,'Contemporary Italian Design'),
      description: t.brandDescription,
    };
  const [kind, slug] = path.split('/');
  const p =
    kind === 'product' ? products.find((p) => p.slug === slug) : undefined;
  const c =
    kind === 'collections'
      ? collections.find((c) => c.slug === slug)
      : undefined;
  const d =
    kind === 'designers' ? designers.find((d) => d.slug === slug) : undefined;
  const a =
    kind === 'journal' ? articles.find((a) => a.slug === slug) : undefined;
  if (p)
    return {
      title: `${p.name[locale]} | SHOPXT`,
      description: p.description[locale],
    };
  if (c)
    return {
      title: `${c.name[locale]} | SHOPXT`,
      description: c.description[locale],
    };
  if (d)
    return {
      title: `${d.name} | SHOPXT`,
      description: d.introduction[locale],
    };
  if (a)
    return {
      title: `${a.title[locale]} | SHOPXT`,
      description: a.summary[locale],
    };
  const map: Record<string, [string, string]> = {
    shop: [t.shop, t.catalogueBody],
    'shop/furniture': [t.furniture, t.catalogueBody],
    'shop/lighting': [t.lighting, t.catalogueBody],
    'shop/accessories': [t.accessories, t.catalogueBody],
    'shop/new': [t.new, t.catalogueBody],
    collections: [t.collections, t.collectionIntro],
    designers: [t.designers, t.designerIntro],
    journal: [t.journal, t.journalIntro],
    wishlist: [t.wishlist, t.emptyWishlistBody],
    cart: [t.cart, t.emptyCartBody],
    checkout: [t.checkout, t.checkoutNotice],
    'order-confirmation': [t.orderSuccess, t.orderNotice],
    about: [t.about, t.aboutLead],
    contact: [t.contact, t.contactBody],
    'shipping-returns': [t.shipping, t.shippingNotice],
    faq: [t.faq, t.faqIntro],
    privacy: [t.privacy, t.privacyInfo],
  };
  const pair = map[path] ?? [t.notFoundTitle, t.notFoundBody];
  return { title: `${pair[0]} | SHOPXT`, description: pair[1] };
}
