import test from 'node:test';
import assert from 'node:assert/strict';
import { products } from '../../src/data/products';
import { articles } from '../../src/data/editorial';
import { messages } from '../../src/lib/i18n';
import { calculateTotals, validateCart } from '../../src/services/cart-service';
import {
  emptyFilters,
  filterProducts,
  searchProducts,
} from '../../src/services/catalogue-service';
import {
  validPostalCode,
  simulateOrder,
} from '../../src/services/checkout-service';
test('catalogue has exactly 24 unique products, eight featured, and valid cross references', () => {
  assert.equal(products.length, 24);
  assert.equal(new Set(products.map((p) => p.id)).size, 24);
  assert.equal(new Set(products.map((p) => p.slug)).size, 24);
  assert.equal(products.filter((p) => p.featured).length, 8);
  for (const p of products) {
    assert.ok(Number.isInteger(p.price) && p.price > 0);
    assert.ok(p.description.it !== p.description.en);
    assert.ok(p.variants.some((v) => v.available));
    assert.ok(p.relatedIds.every((id) => products.some((p) => p.id === id)));
  }
});
test('shipping threshold is strictly above €1500 and is assessed before discount', () => {
  const threshold = [
    { productId: 'p16', variantId: 'natural', quantity: 6 },
    { productId: 'p19', variantId: 'natural', quantity: 1 },
    { productId: 'p21', variantId: 'natural', quantity: 3 },
  ];
  assert.equal(calculateTotals(threshold, true).subtotal, 150000);
  assert.equal(calculateTotals(threshold, true).shipping, 4900);
  assert.equal(
    calculateTotals(
      [...threshold, { productId: 'p23', variantId: 'natural', quantity: 1 }],
      true,
    ).shipping,
    0,
  );
  const basket = [{ productId: 'p01', variantId: 'natural', quantity: 1 }];
  assert.deepEqual(calculateTotals(basket, true), {
    subtotal: 249000,
    discount: 24900,
    shipping: 0,
    total: 224100,
  });
  assert.deepEqual(
    calculateTotals(
      [{ productId: 'p21', variantId: 'natural', quantity: 2 }],
      true,
    ),
    { subtotal: 15800, discount: 1580, shipping: 4900, total: 19120 },
  );
  assert.equal(calculateTotals(basket, true, 'express').total, 233000);
  assert.deepEqual(calculateTotals([], true), {
    subtotal: 0,
    discount: 0,
    shipping: 0,
    total: 0,
  });
});
test('persistent basket rejects unknown products, unavailable variants and invalid quantities; merges duplicate keys', () => {
  assert.deepEqual(validateCart('bad'), []);
  const rows = [
    { productId: 'p01', variantId: 'natural', quantity: 7 },
    { productId: 'p01', variantId: 'natural', quantity: 5 },
    { productId: 'p01', variantId: 'warm', quantity: 2 },
    { productId: 'p01', variantId: 'bad', quantity: 1 },
    { productId: 'bad', variantId: 'natural', quantity: 2 },
    { productId: 'p05', variantId: 'natural', quantity: 1 },
    { productId: 'p08', variantId: 'warm', quantity: 1 },
    { productId: 'p02', variantId: 'natural', quantity: -3 },
    { productId: 'p02', variantId: 'natural', quantity: 1.3 },
  ];
  assert.deepEqual(validateCart(rows), [
    { productId: 'p01', variantId: 'natural', quantity: 10 },
    { productId: 'p01', variantId: 'warm', quantity: 2 },
  ]);
});
test('search matches both languages, accents, category and studio', () => {
  assert.equal(searchProducts('MODULO')[0].id, 'p01');
  assert.ok(searchProducts('boucle').some((p) => p.id === 'p02'));
  assert.equal(searchProducts('illuminazione').length, 6);
  assert.equal(searchProducts('lighting').length, 6);
  assert.ok(searchProducts('travertine').some((p) => p.id === 'p08'));
  assert.ok(
    searchProducts('Studio Forma').every((p) => p.designer === 'Studio Forma'),
  );
  assert.equal(searchProducts('not-a-product').length, 0);
});
test('filters combine, and ordering is numeric', () => {
  const result = filterProducts(
    {
      ...emptyFilters,
      category: 'lighting',
      max: '500',
      available: '1',
      sort: 'low',
    },
    'en',
  );
  assert.deepEqual(
    result.map((p) => p.price),
    [18900, 21900, 24900, 42900],
  );
  assert.equal(
    filterProducts(
      {
        ...emptyFilters,
        category: 'accessories',
        material: 'linen',
        color: 'olive',
      },
      'it',
    )[0].id,
    'p21',
  );
  assert.equal(
    filterProducts({ ...emptyFilters, min: '4000' }, 'it').length,
    0,
  );
});
test('all UI translations exist, and articles contain 350–500 words per language', () => {
  assert.deepEqual(
    Object.keys(messages.it).sort(),
    Object.keys(messages.en).sort(),
  );
  for (const a of articles)
    for (const locale of ['it', 'en'] as const) {
      const words = a.sections
        .map((s) => s.text[locale])
        .join(' ')
        .split(/\s+/).length;
      assert.ok(words >= 350 && words <= 500, `${a.slug} ${locale}: ${words}`);
    }
});
test('sample country postal validation and order summary exclude personal details', () => {
  for (const c of ['IT', 'DE', 'FR']) {
    assert.equal(validPostalCode(c, '20100'), true);
    assert.equal(validPostalCode(c, '123'), false);
  }
  assert.equal(validPostalCode('XX', '20100'), false);
  const order = simulateOrder(
    [{ productId: 'p01', variantId: 'natural', quantity: 1 }],
    true,
    'express',
  );
  assert.match(order.reference, /^SHOPXT-/);
  assert.equal(order.totals.total, 233000);
  assert.deepEqual(Object.keys(order).sort(), [
    'items',
    'reference',
    'shippingMethod',
    'totals',
  ]);
  assert.throws(() => simulateOrder([], false, 'standard'));
});
