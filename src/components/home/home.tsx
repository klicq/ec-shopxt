'use client';
import {phrase} from '@/lib/i18n';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import { products, productById } from '@/data/products';
import { articles, readingTime } from '@/data/editorial';
import { useDemo } from '@/store/demo-store';
import { money } from '@/lib/format';
import { ProductGrid } from '@/components/catalogue/product-card';
import {
  Dialog,
  Photo,
  SectionHeading,
  TextLink,
} from '@/components/common/ui';
export function ArticleCards({ exclude }: { exclude?: string }) {
  const { locale, t } = useDemo();
  return (
    <div className="article-grid">
      {articles
        .filter((a) => a.slug !== exclude)
        .map((a) => (
          <article key={a.slug}>
            <Link href={`/journal/${a.slug}/`} className="article-image">
              <Photo src={a.image} alt={a.title[locale]} />
            </Link>
            <div className="article-meta">
              <span>{a.category[locale]}</span>
              <time dateTime={a.date}>
                {new Intl.DateTimeFormat(locale, {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                }).format(new Date(a.date))}
              </time>
            </div>
            <h3>
              <Link href={`/journal/${a.slug}/`}>{a.title[locale]}</Link>
            </h3>
            <p>{a.summary[locale]}</p>
            <TextLink href={`/journal/${a.slug}/`}>
              {t('readArticle')}
              <span className="sr-only">
                {' '}
                · {readingTime(a, locale)} {t('readingMinutes')}
              </span>
            </TextLink>
          </article>
        ))}
    </div>
  );
}
export function Newsletter() {
  const { t } = useDemo();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  const [error, setError] = useState(false);
  return (
    <section className="newsletter">
      <div data-tour="newsletter" className="container newsletter-inner">
        <div>
          <h2>{t('newsletterTitle')}</h2>
          <p>{t('newsletterBody')}</p>
        </div>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
              setError(true);
              return;
            }
            setError(false);
            setEmail('');
            setDone(true);
          }}
          aria-label={t('newsletterLabel')}
        >
          {done ? (
            <p role="status" className="success">
              {t('newsletterSuccess')}
            </p>
          ) : (
            <>
              <label htmlFor="newsletter-email">{t('email')}</label>
              <div className="newsletter-input">
                <input
                  id="newsletter-email"
                  type="email"
                  autoComplete="off"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nome@esempio.it"
                  aria-invalid={error}
                  aria-describedby={
                    error ? 'newsletter-error' : 'newsletter-note'
                  }
                />
                <button type="submit" aria-label={t('subscribe')}>
                  <ArrowRight size={23} />
                </button>
              </div>
              {error && (
                <p id="newsletter-error" role="alert" className="error small">
                  {t('invalidEmail')}
                </p>
              )}
            </>
          )}
          <p id="newsletter-note" className="small muted">
            {t('demoNotice')}
          </p>
        </form>
      </div>
    </section>
  );
}
export function HomePage() {
  const { t, locale } = useDemo();
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('editorial-enter');
          animations.push(...entry.target.getAnimations());
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 },
    );
    document
      .querySelectorAll(
        '.editorial-intro > *, .section-heading, .collection-story > *, .studio-copy > *, .newsletter-inner > *',
      )
      .forEach((element) => observer.observe(element));
    const stop = () => {
      if (preference.matches) {
        observer.disconnect();
        animations.forEach((animation) => animation.cancel());
      }
    };
    preference.addEventListener('change', stop);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener('change', stop);
    };
  }, []);
  const [hotspot, setHotspot] = useState<string | null>(null);
  const selected = hotspot ? productById(hotspot) : null;
  const categories = [
    { key: 'seating', href: '/shop/furniture/?subcategory=seating' },
    { key: 'tables', href: '/shop/furniture/?subcategory=tables' },
    { key: 'lighting', href: '/shop/lighting/' },
    { key: 'categoryAccessories', href: '/shop/accessories/' },
  ] as const;
  return (
    <div className="home-editorial">
      <section className="hero">
        <picture>
          <source
            media="(max-width: 640px)"
            srcSet="/images/contemporary.webp"
          />
          <img
            src="/images/contemporary.webp"
            alt={t('photoInterior')}
            width={1920}
            height={1080}
            fetchPriority="high"
          />
        </picture>
        <div className="container hero-content">
          <p className="eyebrow">{t('heroLabel')}</p>
          <h1>
            {locale !== 'it' && locale !== 'en' ? phrase(locale,'The art of living.') : locale === 'it' ? (
              <>
                L’arte di
                <br />
                abitare.
              </>
            ) : (
              <>
                The art
                <br />
                of living.
              </>
            )}
          </h1>
          <p className="hero-description">{t('heroBody')}</p>
          <Link href="/collections/abitare-contemporaneo/" className="button">
            {t('explore')}
            <ArrowRight size={18} />
          </Link>
          <TextLink href="/about/">{t('aboutLink')}</TextLink>
          <p className="hero-colophon">
            {locale === 'it'
              ? 'Arredi, materia, luce.'
              : phrase(locale,'Furniture, material, light.')}
          </p>
        </div>
      </section>
      <section className="container editorial-intro">
        <h2>{t('introTitle')}</h2>
        <div>
          <p>{t('introBody')}</p>
          <TextLink href="/about/">{t('aboutLink')}</TextLink>
        </div>
      </section>
      <section className="container section categories">
        <SectionHeading title={t('categoryTitle')} />
        <div className="category-grid">
          {categories.map((c, i) => (
            <Link data-tour="categories" key={c.key} href={c.href}>
              <div className="category-image">
                <Photo src={`/images/category-${i + 1}.webp`} alt={t(c.key)} />
              </div>
              <h3>
                {t(c.key)}
                <ArrowRight size={21} />
              </h3>
            </Link>
          ))}
        </div>
      </section>
      <section className="section featured">
        <div className="container">
          <SectionHeading
            title={t('featuredTitle')}
            body={t('featuredBody')}
            action={<TextLink href="/shop/">{t('viewAll')}</TextLink>}
          />
          <ProductGrid products={products.filter((p) => p.featured)} />
        </div>
      </section>
      <section className="featured-collection">
        <div className="collection-photo">
          <Photo src="/images/materia.webp" alt={t('naturalTitle')} />
        </div>
        <div className="collection-story">
          <p className="eyebrow">{t('naturalTitle')}</p>
          <h2>{t('naturalSubtitle')}</h2>
          <p>{t('naturalBody')}</p>
          <TextLink href="/collections/materia-naturale/">
            {t('exploreMateria')}
          </TextLink>
        </div>
      </section>
      <section className="container section look-section">
        <SectionHeading title={t('lookTitle')} body={t('lookBody')} />
        <div className="look-composition">
          <div className="look-image">
            <Photo src="/images/look.webp" alt={t('photoInterior')} />
            {['p01', 'p08', 'p13'].map((id, i) => (
              <button
                className={`hotspot hotspot-${i}`}
                key={id}
                onClick={() => setHotspot(id)}
                aria-label={productById(id)?.name[locale]}
              >
                <Plus size={20} />
              </button>
            ))}
          </div>
          <div
            data-tour="look"
            className="look-list"
            aria-label={t('lookList')}
          >
            {['p01', 'p08', 'p13'].map((id) => {
              const p = productById(id)!;
              return (
                <button key={id} onClick={() => setHotspot(id)}>
                  <img
                    src={p.images[0]}
                    alt=""
                    width={100}
                    height={125}
                    loading="lazy"
                  />
                  <span className="look-object">
                    <small>{p.designer}</small>
                    <strong>{p.name[locale]}</strong>
                    <span>{money(p.price, locale)}</span>
                  </span>
                  <Plus size={18} />
                </button>
              );
            })}
          </div>
        </div>
        <Dialog
          open={!!selected}
          title={selected?.name[locale] ?? t('viewProduct')}
          onClose={() => setHotspot(null)}
        >
          {selected && (
            <div className="hotspot-product">
              <img
                src={selected.images[0]}
                alt={selected.name[locale]}
                width={300}
                height={375}
              />
              <p>{selected.designer}</p>
              <p>{money(selected.price, locale)}</p>
              <Link
                className="button"
                href={`/product/${selected.slug}/`}
                onClick={() => setHotspot(null)}
              >
                {t('viewProduct')}
              </Link>
            </div>
          )}
        </Dialog>
      </section>
      <section className="studio-section container">
        <div className="studio-copy">
          <p className="eyebrow">Studio Forma</p>
          <h2>{t('spotlightTitle')}</h2>
          <p>{t('spotlightBody')}</p>
          <TextLink href="/designers/studio-forma/">{t('meetStudio')}</TextLink>
        </div>
        <Photo src="/images/studio.webp" alt={t('photoStudio')} />
      </section>
      <section className="container section journal-section">
        <SectionHeading
          title={t('journalTitle')}
          action={<TextLink href="/journal/">{t('journal')}</TextLink>}
        />
        <ArticleCards />
      </section>
      <Newsletter />
    </div>
  );
}
