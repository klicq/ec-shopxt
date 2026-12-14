'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Heart, Expand, ChevronDown, ShoppingBag } from 'lucide-react';
import { useDemo } from '@/store/demo-store';
import { productById } from '@/data/products';
import { designers } from '@/data/designers';
import { money } from '@/lib/format';
import {
  Breadcrumbs,
  Dialog,
  Quantity,
  SectionHeading,
} from '@/components/common/ui';
import { ProductGrid } from '@/components/catalogue/product-card';
import type { Product } from '@/types';
export function ProductDetail({ product: p }: { product: Product }) {
  const { t, locale, add, wishlist, toggleWish } = useDemo();
  const [variant, setVariant] = useState(p.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const [photo, setPhoto] = useState(0);
  const [zoom, setZoom] = useState(false);
  const saved = wishlist.includes(p.id);
  const selected = p.variants.find((v) => v.id === variant)!;
  return (
    <div className="container page product-page">
      <Breadcrumbs
        items={[
          { label: t('shop'), href: '/shop/' },
          { label: t(p.category), href: `/shop/${p.category}/` },
          { label: p.name[locale] },
        ]}
      />
      <div className="product-layout">
        <div className="gallery">
          <button
            className="main-product-image"
            onClick={() => setZoom(true)}
            aria-label={`${t('zoom')}: ${p.name[locale]}`}
          >
            <img
              key={photo}
              src={p.images[photo]}
              alt={`${p.name[locale]} — ${t('image')} ${photo + 1}`}
              width={900}
              height={1125}
              fetchPriority="high"
            />
            <span>
              <Expand size={21} />
            </span>
          </button>
          <div data-tour="gallery" className="gallery-thumbnails">
            {p.images.map((src, i) => (
              <button
                key={src}
                className={photo === i ? 'active' : ''}
                onClick={() => setPhoto(i)}
                aria-label={`${t('image')} ${i + 1}`}
                aria-pressed={photo === i}
              >
                <img src={src} alt="" width={80} height={100} />
              </button>
            ))}
          </div>
        </div>
        <div className="product-information">
          <Link
            className="eyebrow"
            href={`/designers/${designers.find((d) => d.name === p.designer)?.slug}/`}
          >
            {p.designer}
          </Link>
          <h1>{p.name[locale]}</h1>
          <p className="detail-price">{money(p.price, locale)}</p>
          <p className="product-description">{p.description[locale]}</p>
          <fieldset data-tour="finish" className="variant-picker">
            <legend>
              {t('variant')}: <strong>{selected.name[locale]}</strong>
            </legend>
            <div className="swatches">
              {p.variants.map((v) => (
                <button
                  key={v.id}
                  aria-label={`${v.name[locale]}${!v.available ? ` — ${t('unavailable')}` : ''}`}
                  aria-pressed={variant === v.id}
                  disabled={!v.available}
                  title={v.name[locale]}
                  className={variant === v.id ? 'selected' : ''}
                  onClick={() => setVariant(v.id)}
                >
                  <span style={{ background: v.color }} />
                  {variant === v.id && <span className="swatch-check">✓</span>}
                </button>
              ))}
            </div>
            <p className="small muted">{selected.material[locale]}</p>
          </fieldset>
          <div className="purchase-actions">
            <Quantity value={quantity} onChange={setQuantity} />
            <button
              className="wish-detail icon-button"
              aria-label={t(saved ? 'unsave' : 'save')}
              aria-pressed={saved}
              onClick={() => toggleWish(p.id)}
            >
              <Heart size={21} fill={saved ? 'currentColor' : 'none'} />
            </button>
          </div>
          <p className="availability">
            {p.available ? '✓' : '—'}{' '}
            {t(p.available ? 'available' : 'unavailable')}
          </p>
          <button
            data-tour="purchase"
            className="button full add-button"
            disabled={!p.available || !selected.available}
            onClick={() => add(p.id, variant, quantity)}
          >
            <ShoppingBag size={18} />
            {t(p.available ? 'add' : 'unavailable')}
          </button>

          <div className="product-accordions">
            {[
              { label: 'details' as const, body: p.description[locale] },
              {
                label: 'dimensions' as const,
                body: `${p.dimensions} · ${t('weight')}: ${p.weight} kg`,
              },
              {
                label: 'care' as const,
                body: `${p.material[locale]}. ${p.care[locale]}`,
              },
              { label: 'delivery' as const, body: p.delivery[locale] },
            ].map((row) => (
              <details key={row.label} data-tour={row.label}>
                <summary>
                  {t(row.label)}
                  <ChevronDown size={17} />
                </summary>
                <p>{row.body}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <section className="section">
        <SectionHeading title={t('related')} />
        <ProductGrid
          products={p.relatedIds.map((id) => productById(id)!).filter(Boolean)}
        />
      </section>
      <Dialog
        open={zoom}
        onClose={() => setZoom(false)}
        title={p.name[locale]}
        wide
      >
        <img
          className="zoom-image"
          src={p.images[photo]}
          alt={p.name[locale]}
          width={900}
          height={1125}
        />
      </Dialog>
    </div>
  );
}
