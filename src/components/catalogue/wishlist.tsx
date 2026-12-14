'use client';
import { useState } from 'react';
import { useDemo } from '@/store/demo-store';
import { productById } from '@/data/products';
import { ProductGrid } from './product-card';
import { Breadcrumbs, ConfirmDialog, EmptyState } from '@/components/common/ui';
export function WishlistPage() {
  const { t, wishlist, clearWish } = useDemo();
  const [confirm, setConfirm] = useState(false);
  return (
    <div className="container page wishlist-page">
      <Breadcrumbs items={[{ label: t('wishlist') }]} />
      <div className="section-heading">
        <h1>
          {t('wishlist')}{' '}
          <span className="heading-count">({wishlist.length})</span>
        </h1>
        {wishlist.length > 0 && (
          <button className="text-link" onClick={() => setConfirm(true)}>
            {t('clearWishlist')}
          </button>
        )}
      </div>
      {wishlist.length ? (
        <ProductGrid
          products={wishlist.map((id) => productById(id)!).filter(Boolean)}
          move
        />
      ) : (
        <EmptyState title={t('emptyWishlist')} body={t('emptyWishlistBody')} />
      )}
      <ConfirmDialog
        open={confirm}
        onClose={() => setConfirm(false)}
        title={t('clearWishlistConfirm')}
        onConfirm={clearWish}
      />
    </div>
  );
}
