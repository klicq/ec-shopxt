'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Heart, Eye, ArrowRight } from 'lucide-react';
import { useDemo } from '@/store/demo-store';
import { money } from '@/lib/format';
import type { Product } from '@/types';
import { Dialog } from '@/components/common/ui';
export function ProductCard({
  product: p,
  move = false,
}: {
  product: Product;
  move?: boolean;
}) {
  const { locale, t, wishlist, toggleWish, add, tourTarget } = useDemo();
  const [quick, setQuick] = useState(false);
  const [variant, setVariant] = useState('natural');
  const saved = wishlist.includes(p.id);
  return (
    <article
      data-tour={p.id === 'p01' ? 'modulo' : undefined}
      className="product-card"
      data-product-id={p.id}
    >
      <div className="product-image">
        <Link href={`/product/${p.slug}/`} aria-label={p.name[locale]}>
          <img
            src={p.images[0]}
            alt={p.name[locale]}
            width={640}
            height={800}
            loading="lazy"
          />
          {p.images[1] && (
            <img
              className="secondary-image"
              src={p.images[1]}
              alt=""
              width={640}
              height={800}
              loading="lazy"
            />
          )}
        </Link>
        {p.isNew && <span className="new-label">{t('new')}</span>}
        <button
          className={`wish-button ${saved ? 'saved' : ''}`}
          aria-label={`${t(saved ? 'unsave' : 'save')}: ${p.name[locale]}`}
          aria-pressed={saved}
          onClick={() => toggleWish(p.id)}
        >
          <Heart size={19} fill={saved ? 'currentColor' : 'none'} />
        </button>
        <button
          className="quick-button"
          onClick={() => setQuick(true)}
          aria-label={`${t('quickView')}: ${p.name[locale]}`}
        >
          <Eye size={17} />
          <span>{t('quickView')}</span>
        </button>
      </div>
      <div className="product-caption">
        <p className="product-designer">{p.designer}</p>
        <h3>
          <Link href={`/product/${p.slug}/`}>{p.name[locale]}</Link>
        </h3>
        <p className="price">{money(p.price, locale)}</p>
      </div>
      {move && (
        <button
          data-tour="wishlist"
          className="text-link move-button"
          disabled={!p.available}
          onClick={() => {
            add(p.id);
            toggleWish(p.id);
          }}
        >
          {t(p.available ? 'moveToCart' : 'unavailable')}
          <ArrowRight size={16} />
        </button>
      )}
      <Dialog
        open={quick || (tourTarget === 'quick' && p.id === 'p01')}
        onClose={() => setQuick(false)}
        title={t('quickView')}
        wide
      >
        <div className="quick-content">
          <img
            src={p.images[0]}
            alt={p.name[locale]}
            width={640}
            height={800}
          />
          <div>
            <p className="eyebrow">{p.designer}</p>
            <h2>{p.name[locale]}</h2>
            <p className="price">{money(p.price, locale)}</p>
            <p>{p.description[locale]}</p>
            <label data-tour="quick" className="field">
              {t('variant')}
              <select
                value={variant}
                onChange={(e) => setVariant(e.target.value)}
              >
                {p.variants.map((v) => (
                  <option key={v.id} value={v.id} disabled={!v.available}>
                    {v.name[locale]}
                    {!v.available ? ` — ${t('unavailable')}` : ''}
                  </option>
                ))}
              </select>
            </label>
            <button
              className="button"
              disabled={!p.available}
              onClick={() => {
                setQuick(false);
                add(p.id, variant);
              }}
            >
              {t(p.available ? 'add' : 'unavailable')}
            </button>
            <Link
              className="text-link"
              href={`/product/${p.slug}/`}
              onClick={() => setQuick(false)}
            >
              {t('viewProduct')}
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </Dialog>
    </article>
  );
}
export function ProductGrid({
  products,
  move = false,
}: {
  products: Product[];
  move?: boolean;
}) {
  return (
    <div className="product-grid">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} move={move} />
      ))}
    </div>
  );
}
