'use client';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useDemo } from '@/store/demo-store';
import { collections } from '@/data/collections';
import { designers } from '@/data/designers';
import { products, productById } from '@/data/products';
import { readingTime } from '@/data/editorial';
import { ProductGrid } from '@/components/catalogue/product-card';
import {
  Breadcrumbs,
  Photo,
  SectionHeading,
  TextLink,
} from '@/components/common/ui';
import { ArticleCards } from '@/components/home/home';
import type { Article, Collection, Designer } from '@/types';
export function CollectionsPage() {
  const { t, locale } = useDemo();
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: t('collections') }]} />
      <div className="page-intro">
        <h1>{t('collections')}</h1>
        <p>{t('collectionIntro')}</p>
      </div>
      <div className="collection-index">
        {collections.map((c, i) => (
          <article className={i % 2 ? 'reverse' : ''} key={c.slug}>
            <Link href={`/collections/${c.slug}/`}>
              <Photo src={c.image} alt={c.name[locale]} />
            </Link>
            <div>
              <h2>{c.name[locale]}</h2>
              <h3>{c.subtitle[locale]}</h3>
              <p>{c.description[locale]}</p>
              <TextLink href={`/collections/${c.slug}/`}>
                {t('explore')}
              </TextLink>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
export function CollectionPage({ collection: c }: { collection: Collection }) {
  const { t, locale } = useDemo();
  return (
    <>
      <div data-tour="collection" className="container page editorial-top">
        <Breadcrumbs
          items={[
            { label: t('collections'), href: '/collections/' },
            { label: c.name[locale] },
          ]}
        />
        <div
          className={`collection-title ${c.slug === 'luce-e-forma' ? 'light-title' : ''}`}
        >
          <h1>{c.name[locale]}</h1>
          <p>{c.description[locale]}</p>
        </div>
      </div>
      <div
        className={`collection-wide-image ${c.slug === 'abitare-contemporaneo' ? 'contained-image' : ''}`}
      >
        <Photo src={c.image} alt={c.name[locale]} priority />
      </div>
      <div className="container">
        <section
          className={`collection-text ${c.slug === 'luce-e-forma' ? 'dark-editorial' : ''}`}
        >
          <h2>{c.subtitle[locale]}</h2>
          <div>
            {c.sections.map((s) => (
              <div key={s.title.en}>
                <h3>{s.title[locale]}</h3>
                <p>{s.text[locale]}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="section">
          <SectionHeading
            title={t('productsInCollection')}
            action={<TextLink href="/shop/">{t('viewAll')}</TextLink>}
          />
          <ProductGrid
            products={c.productIds
              .map((id) => productById(id)!)
              .filter(Boolean)}
          />
        </section>
        <section className="section related-collections">
          <SectionHeading title={t('relatedCollections')} />
          <div>
            {collections
              .filter((other) => other.slug !== c.slug)
              .map((other) => (
                <Link href={`/collections/${other.slug}/`} key={other.slug}>
                  <Photo src={other.image} alt={other.name[locale]} />
                  <h3>
                    {other.name[locale]}
                    <ArrowRight size={22} />
                  </h3>
                </Link>
              ))}
          </div>
        </section>
      </div>
    </>
  );
}
export function DesignersPage() {
  const { t, locale } = useDemo();
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: t('designers') }]} />
      <div className="page-intro">
        <h1>{t('designers')}</h1>
        <p>{t('designerIntro')}</p>
      </div>
      <div className="designer-grid">
        {designers.map((d) => (
          <article key={d.slug}>
            <Link href={`/designers/${d.slug}/`}>
              <Photo src={d.image} alt={d.name} />
              <h2>{d.name}</h2>
            </Link>
            <p>{d.introduction[locale]}</p>
            <TextLink href={`/designers/${d.slug}/`}>{t('discover')}</TextLink>
          </article>
        ))}
      </div>
    </div>
  );
}
export function DesignerPage({ designer: d }: { designer: Designer }) {
  const { t, locale } = useDemo();
  return (
    <div className="container page">
      <Breadcrumbs
        items={[
          { label: t('designers'), href: '/designers/' },
          { label: d.name },
        ]}
      />
      <div className="designer-hero">
        <div data-tour="designer">
          <p className="eyebrow">{t('designers')}</p>
          <h1>{d.name}</h1>
          <p className="lead">{d.introduction[locale]}</p>
        </div>
        <Photo src={d.image} alt={t('photoStudio')} priority />
      </div>
      <div className="designer-story">
        <section>
          <h2>{t('philosophy')}</h2>
          <p>{d.philosophy[locale]}</p>
        </section>
        <section>
          <h2>{t('materials')}</h2>
          <p>{d.materials[locale]}</p>
        </section>
      </div>
      <section className="section">
        <SectionHeading title={t('featuredTitle')} />
        <ProductGrid products={products.filter((p) => p.designer === d.name)} />
      </section>
    </div>
  );
}
export function JournalPage() {
  const { t } = useDemo();
  return (
    <div className="container page journal-page">
      <Breadcrumbs items={[{ label: t('journal') }]} />
      <div className="page-intro">
        <p className="eyebrow">SHOPXT Journal</p>
        <h1>{t('journalTitle')}</h1>
        <p>{t('journalIntro')}</p>
      </div>
      <ArticleCards />
    </div>
  );
}
export function ArticlePage({ article: a }: { article: Article }) {
  const { t, locale } = useDemo();
  return (
    <>
      <div className="container page article-header">
        <Breadcrumbs
          items={[
            { label: t('journal'), href: '/journal/' },
            { label: a.title[locale] },
          ]}
        />
        <p className="eyebrow">{a.category[locale]}</p>
        <h1>{a.title[locale]}</h1>
        <p className="lead">{a.summary[locale]}</p>
        <p data-tour="journal" className="article-meta">
          <time dateTime={a.date}>
            {new Intl.DateTimeFormat(locale, {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            }).format(new Date(a.date))}
          </time>
          <span>
            {readingTime(a, locale)} {t('readingMinutes')}
          </span>
        </p>
      </div>
      <div className="container">
        <Photo
          className="article-cover"
          src={a.image}
          alt={a.title[locale]}
          priority
        />
        <article className="article-body">
          {a.sections.map((s) => (
            <section key={s.title.en}>
              <h2>{s.title[locale]}</h2>
              <p>{s.text[locale]}</p>
            </section>
          ))}
        </article>
        <section className="section">
          <SectionHeading title={t('suggestedProducts')} />
          <ProductGrid
            products={a.productIds
              .map((id) => productById(id)!)
              .filter(Boolean)}
          />
        </section>
        <section className="section">
          <SectionHeading title={t('relatedArticles')} />
          <ArticleCards exclude={a.slug} />
        </section>
      </div>
    </>
  );
}
export function AboutPage() {
  const { t } = useDemo();
  return (
    <>
      <div className="container page">
        <Breadcrumbs items={[{ label: t('about') }]} />
        <div data-tour="about" className="about-title">
          <h1>{t('aboutTitle')}</h1>
          <p className="lead">{t('aboutLead')}</p>
        </div>
        <Photo
          className="about-cover"
          src="/images/contemporary.webp"
          alt={t('photoInterior')}
          priority
        />
        <div className="about-intro">
          <p>{t('aboutParagraph')}</p>
        </div>
        <section className="about-split">
          <Photo src="/images/materia.webp" alt={t('naturalTitle')} />
          <div>
            <h2>{t('aboutSecondTitle')}</h2>
            <p>{t('aboutSecond')}</p>
            <TextLink href="/collections/">{t('collections')}</TextLink>
          </div>
        </section>
        <section className="about-disclosure">
          <h2>{t('aboutThirdTitle')}</h2>
          <p>{t('aboutThird')}</p>
          <TextLink href="/shop/">{t('browse')}</TextLink>
        </section>
      </div>
    </>
  );
}
