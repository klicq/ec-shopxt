'use client';
import { useEffect } from 'react';
import Link from 'next/link';
import { HomePage } from '@/components/home/home';
import { CataloguePage } from '@/components/catalogue/catalogue';
import { ProductDetail } from '@/components/product/product-detail';
import { WishlistPage } from '@/components/catalogue/wishlist';
import { CartPage } from '@/components/cart/basket';
import { CheckoutPage, ConfirmationPage } from '@/components/checkout/checkout';
import {
  AboutPage,
  ArticlePage,
  CollectionPage,
  CollectionsPage,
  DesignerPage,
  DesignersPage,
  JournalPage,
} from '@/components/editorial/pages';
import { ContactPage, InformationPage } from '@/components/common/information';
import { productBySlug } from '@/data/products';
import { collections } from '@/data/collections';
import { designers } from '@/data/designers';
import { articles } from '@/data/editorial';
import { useDemo } from '@/store/demo-store';
import { pageMeta } from '@/lib/routes';
export function PageView({ path }: { path: string }) {
  const { locale, t } = useDemo();
  useEffect(() => {
    const meta = pageMeta(path, locale);
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', meta.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', meta.description);
  }, [path, locale]);
  const [kind, slug] = path.split('/');
  if (!path) return <HomePage />;
  if (kind === 'shop')
    return (
      <CataloguePage
        key={path}
        category={
          ['furniture', 'lighting', 'accessories'].includes(slug)
            ? slug
            : undefined
        }
        onlyNew={slug === 'new'}
      />
    );
  if (kind === 'product') {
    const p = productBySlug(slug);
    if (p) return <ProductDetail key={p.id} product={p} />;
  }
  if (kind === 'collections') {
    const c = collections.find((c) => c.slug === slug);
    return c ? <CollectionPage collection={c} /> : <CollectionsPage />;
  }
  if (kind === 'designers') {
    const d = designers.find((d) => d.slug === slug);
    return d ? <DesignerPage designer={d} /> : <DesignersPage />;
  }
  if (kind === 'journal') {
    const a = articles.find((a) => a.slug === slug);
    return a ? <ArticlePage article={a} /> : <JournalPage />;
  }
  if (path === 'wishlist') return <WishlistPage />;
  if (path === 'cart') return <CartPage />;
  if (path === 'checkout') return <CheckoutPage />;
  if (path === 'order-confirmation') return <ConfirmationPage />;
  if (path === 'about') return <AboutPage />;
  if (path === 'contact') return <ContactPage />;
  if (path === 'faq' || path === 'privacy' || path === 'shipping-returns')
    return <InformationPage kind={path} />;
  return (
    <div className="container page not-found">
      <p className="eyebrow">404</p>
      <h1>{t('notFoundTitle')}</h1>
      <p>{t('notFoundBody')}</p>
      <Link className="button" href="/">
        {t('backHome')}
      </Link>
    </div>
  );
}
