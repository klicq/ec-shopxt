import { productById } from '@/data/products';
import type { CartItem, Totals } from '@/types';
export function calculateTotals(
  items: CartItem[],
  coupon: boolean,
  method: 'standard' | 'express' = 'standard',
): Totals {
  const subtotal = items.reduce(
    (sum, item) =>
      sum + (productById(item.productId)?.price ?? 0) * item.quantity,
    0,
  );
  const discount = coupon ? Math.round(subtotal * 0.1) : 0;
  const shipping =
    subtotal === 0
      ? 0
      : method === 'express'
        ? 8900
        : subtotal > 150000
          ? 0
          : 4900;
  return {
    subtotal,
    discount,
    shipping,
    total: Math.max(0, subtotal - discount + shipping),
  };
}
export function validateCart(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return [];
  const result: CartItem[] = [];
  for (const entry of value.slice(0, 100)) {
    if (!entry || typeof entry !== 'object') continue;
    const p = productById(entry.productId);
    if (
      !p ||
      !p.available ||
      !p.variants.some((v) => v.id === entry.variantId && v.available) ||
      !Number.isInteger(entry.quantity) ||
      entry.quantity < 1 ||
      entry.quantity > 10
    )
      continue;
    const existing = result.find(
      (x) => x.productId === p.id && x.variantId === entry.variantId,
    );
    if (existing)
      existing.quantity = Math.min(10, existing.quantity + entry.quantity);
    else
      result.push({
        productId: p.id,
        variantId: entry.variantId,
        quantity: entry.quantity,
      });
  }
  return result;
}
