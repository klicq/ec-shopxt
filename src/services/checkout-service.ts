import type { CartItem, DemoOrder } from '@/types';
import { calculateTotals, validateCart } from './cart-service';
export function simulateOrder(
  items: CartItem[],
  coupon: boolean,
  method: 'standard' | 'express',
): DemoOrder {
  const validated = validateCart(items);
  if (!validated.length) throw new Error('EMPTY_BASKET');
  return {
    reference: `SHOPXT-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
    items: validated,
    totals: calculateTotals(validated, coupon, method),
    shippingMethod: method,
  };
}
export function validPostalCode(country: string, code: string) {
  return country === 'IT' || country === 'DE' || country === 'FR'
    ? /^\d{5}$/.test(code.trim())
    : false;
}
