import { products } from '@/data/products';
import { normalize } from '@/lib/format';
import type { Locale, Product } from '@/types';
export type Filters = {
  q: string;
  category: string;
  subcategory: string;
  min: string;
  max: string;
  designer: string;
  material: string;
  color: string;
  fresh: string;
  available: string;
  sort: string;
};
export const emptyFilters: Filters = {
  q: '',
  category: '',
  subcategory: '',
  min: '',
  max: '',
  designer: '',
  material: '',
  color: '',
  fresh: '',
  available: '',
  sort: 'recommended',
};
export function searchProducts(query: string): Product[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return products.filter((p) =>
    terms.every((t) =>
      normalize(
        [
          ...Object.values(p.name),
          ...Object.values(p.material),
          p.designer,
          p.category,
          p.subcategory,
          p.category === 'furniture'
            ? 'arredamento divani poltrone tavoli sedute'
            : p.category === 'lighting'
              ? 'illuminazione lampade'
              : 'complementi accessori',
        ].join(' '),
      ).includes(t),
    ),
  );
}
export function filterProducts(filters: Filters, locale: Locale): Product[] {
  const list = searchProducts(filters.q).filter(
    (p) =>
      (!filters.category || p.category === filters.category) &&
      (!filters.subcategory || p.subcategory === filters.subcategory) &&
      (!filters.min || p.price >= Number(filters.min) * 100) &&
      (!filters.max || p.price <= Number(filters.max) * 100) &&
      (!filters.designer || p.designer === filters.designer) &&
      (!filters.material ||
        normalize(p.material.en).includes(normalize(filters.material))) &&
      (!filters.color ||
        p.variants.some((v) => v.id === filters.color && v.available)) &&
      (!filters.fresh || p.isNew) &&
      (!filters.available || p.available),
  );
  return list.sort((a, b) =>
    filters.sort === 'low'
      ? a.price - b.price
      : filters.sort === 'high'
        ? b.price - a.price
        : filters.sort === 'name'
          ? a.name[locale].localeCompare(b.name[locale], locale)
          : filters.sort === 'new'
            ? Number(b.isNew) - Number(a.isNew)
            : Number(b.featured) - Number(a.featured),
  );
}
