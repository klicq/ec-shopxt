'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { productById } from '@/data/products';
import { useDemo } from '@/store/demo-store';
import { calculateTotals } from '@/services/cart-service';
import { money } from '@/lib/format';
import {
  Breadcrumbs,
  Dialog,
  EmptyState,
  Quantity,
} from '@/components/common/ui';
import type { CartItem, Totals } from '@/types';
export function TotalRows({ totals }: { totals: Totals }) {
  const { t, locale } = useDemo();
  return (
    <dl data-tour="basket" className="totals">
      <div>
        <dt>{t('subtotal')}</dt>
        <dd>{money(totals.subtotal, locale)}</dd>
      </div>
      {totals.discount > 0 && (
        <div>
          <dt>{t('discount')} · SHOPXT10</dt>
          <dd>−{money(totals.discount, locale)}</dd>
        </div>
      )}
      <div>
        <dt>{t('shippingCost')}</dt>
        <dd>{totals.shipping ? money(totals.shipping, locale) : t('free')}</dd>
      </div>
      <div className="grand-total">
        <dt>{t('total')}</dt>
        <dd data-testid="grand-total">{money(totals.total, locale)}</dd>
      </div>
    </dl>
  );
}
export function BasketItems({
  items,
  editable = true,
  onNavigate,
}: {
  items: CartItem[];
  editable?: boolean;
  onNavigate?: () => void;
}) {
  const { t, locale, update, remove } = useDemo();
  return (
    <div className="basket-items">
      {items.map((item) => {
        const p = productById(item.productId);
        if (!p) return null;
        return (
          <article
            className="basket-item"
            key={`${item.productId}-${item.variantId}`}
          >
            <Link href={`/product/${p.slug}/`} onClick={onNavigate}>
              <img
                src={p.images[0]}
                alt={p.name[locale]}
                width={112}
                height={140}
              />
            </Link>
            <div className="basket-item-body">
              <p className="small muted">{p.designer}</p>
              <h3>
                <Link href={`/product/${p.slug}/`} onClick={onNavigate}>
                  {p.name[locale]}
                </Link>
              </h3>
              <p className="small">
                {p.variants.find((v) => v.id === item.variantId)?.name[locale]}{' '}
                · {money(p.price, locale)}
              </p>
              {editable ? (
                <div data-tour="amount" className="basket-actions">
                  <Quantity
                    value={item.quantity}
                    onChange={(q) => update(item.productId, item.variantId, q)}
                  />
                  <button
                    className="icon-button"
                    aria-label={`${t('remove')}: ${p.name[locale]}`}
                    onClick={() => remove(item.productId, item.variantId)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ) : (
                <p className="small">
                  {t('quantity')}: {item.quantity}
                </p>
              )}
              <p className="line-total">
                {t('itemTotal')}: {money(p.price * item.quantity, locale)}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
export function Coupon() {
  const { coupon, setCoupon, t } = useDemo();
  const [code, setCode] = useState('');
  const [error, setError] = useState(false);
  return (
    <form
      data-tour="coupon"
      className="coupon"
      onSubmit={(e) => {
        e.preventDefault();
        const valid = code.trim().toUpperCase() === 'SHOPXT10';
        setError(!valid);
        if (valid) setCoupon(true);
      }}
    >
      <label htmlFor="coupon">{t('coupon')}</label>
      <div>
        <input
          id="coupon"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="SHOPXT10"
          maxLength={30}
        />
        <button className="button secondary" type="submit">
          {t('apply')}
        </button>
      </div>
      <p className={`small ${error ? 'error' : 'muted'}`} role="status">
        {t(error ? 'couponInvalid' : coupon ? 'couponApplied' : 'couponHint')}
      </p>
      {coupon && (
        <button
          type="button"
          className="text-link small"
          onClick={() => setCoupon(false)}
        >
          {t('remove')} SHOPXT10
        </button>
      )}
    </form>
  );
}
export function BasketDrawer() {
  const { cart, cartOpen, setCartOpen, t, coupon } = useDemo();
  return (
    <Dialog
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      title={t('cart')}
      side
    >
      {cart.length ? (
        <>
          <BasketItems items={cart} onNavigate={() => setCartOpen(false)} />
          <TotalRows totals={calculateTotals(cart, coupon)} />
          <p className="small muted">{t('shippingNotice')}</p>
          <Link
            className="button full"
            data-tour="drawer"
            href="/cart/"
            onClick={() => setCartOpen(false)}
          >
            {t('reviewCart')}
          </Link>
          <Link
            className="text-link"
            href="/checkout/"
            onClick={() => setCartOpen(false)}
          >
            {t('checkout')}
          </Link>
        </>
      ) : (
        <div
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('a')) setCartOpen(false);
          }}
        >
          <EmptyState title={t('emptyCart')} body={t('emptyCartBody')} />
        </div>
      )}
    </Dialog>
  );
}
export function CartPage() {
  const { t, cart, coupon } = useDemo();
  return (
    <div className="container page">
      <Breadcrumbs items={[{ label: t('cart') }]} />
      <h1>{t('cart')}</h1>
      {!cart.length ? (
        <EmptyState title={t('emptyCart')} body={t('emptyCartBody')} />
      ) : (
        <div className="commerce-layout">
          <BasketItems items={cart} />
          <aside className="order-summary">
            <h2>{t('reviewOrder')}</h2>
            <TotalRows totals={calculateTotals(cart, coupon)} />
            <Coupon />
            <Link className="button full" href="/checkout/">
              {t('checkout')}
            </Link>

            <p className="small muted">{t('shippingNotice')}</p>
          </aside>
        </div>
      )}
    </div>
  );
}
