'use client';
import { useEffect, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { useDemo } from '@/store/demo-store';
import {
  emptyFilters,
  filterProducts,
  type Filters,
} from '@/services/catalogue-service';
import { Breadcrumbs, Dialog, EmptyState } from '@/components/common/ui';
import { ProductGrid } from './product-card';
import type { MessageKey } from '@/lib/i18n';
const materialValues = [
  'oak',
  'walnut',
  'linen',
  'wool',
  'travertine',
  'ceramic',
  'glass',
  'metal',
] as const;
export function CataloguePage({
  category,
  onlyNew = false,
}: {
  category?: string;
  onlyNew?: boolean;
}) {
  const { t, locale } = useDemo();
  const base = {
    ...emptyFilters,
    category: category ?? '',
    fresh: onlyNew ? '1' : '',
  };
  const [filters, setFilters] = useState<Filters>(base);
  const [loaded, setLoaded] = useState(false);
  const [limit, setLimit] = useState(12);
  const [drawer, setDrawer] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const next = {
      ...emptyFilters,
      category: category ?? '',
      fresh: onlyNew ? '1' : '',
    };
    for (const key of Object.keys(next) as (keyof Filters)[]) {
      const val = params.get(key);
      if (val !== null) next[key] = val.slice(0, 100);
    }
    if (category) next.category = category;
    if (onlyNew) next.fresh = '1';
    setFilters(next);
    setLimit(12);
    setLoaded(true);
  }, [category, onlyNew]);
  useEffect(() => {
    if (!loaded) return;
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(filters)) {
      if (
        value &&
        value !== emptyFilters[key as keyof Filters] &&
        !(key === 'category' && value === category) &&
        !(key === 'fresh' && onlyNew)
      )
        query.set(key, value);
    }
    const url = window.location.pathname + (query.size ? `?${query}` : '');
    window.history.replaceState(null, '', url);
  }, [filters, loaded, category, onlyNew]);
  useEffect(() => {
    const onPop = () => {
      const p = new URLSearchParams(location.search);
      const next = {
        ...emptyFilters,
        category: category ?? '',
        fresh: onlyNew ? '1' : '',
      };
      for (const k of Object.keys(next) as (keyof Filters)[]) {
        const v = p.get(k);
        if (v !== null) next[k] = v;
      }
      setFilters(next);
      setLimit(12);
    };
    addEventListener('popstate', onPop);
    return () => removeEventListener('popstate', onPop);
  }, [category, onlyNew]);
  const change = (key: keyof Filters, value: string) => {
    setFilters((old) => ({ ...old, [key]: value }));
    setLimit(12);
  };
  const list = filterProducts(filters, locale);
  const title = category
    ? t(category as MessageKey)
    : onlyNew
      ? t('new')
      : t('catalogueTitle');
  const select = (
    key: keyof Filters,
    label: MessageKey,
    values: { value: string; label: string }[],
  ) => (
    <label className="field">
      {t(label)}
      <select
        aria-label={t(label)}
        value={filters[key]}
        onChange={(e) => change(key, e.target.value)}
      >
        <option value="">{t('all')}</option>
        {values.map((v) => (
          <option key={v.value} value={v.value}>
            {v.label}
          </option>
        ))}
      </select>
    </label>
  );
  const filterContent = (
    <>
      <div data-tour="filters" className="filter-heading">
        <h2>{t('filters')}</h2>
        <button
          className="text-link small"
          onClick={() => {
            setFilters(base);
            setLimit(12);
          }}
        >
          {t('clearAll')}
        </button>
      </div>
      {!category &&
        select(
          'category',
          'category',
          (['furniture', 'lighting', 'accessories'] as const).map((k) => ({
            value: k,
            label: t(k),
          })),
        )}
      <fieldset>
        <legend>{t('price')}</legend>
        <div className="price-inputs">
          <label>
            {t('minPrice')}
            <input
              type="number"
              min="0"
              max="10000"
              value={filters.min}
              placeholder="0"
              onChange={(e) => change('min', e.target.value)}
            />
          </label>
          <label>
            {t('maxPrice')}
            <input
              type="number"
              min="0"
              max="10000"
              value={filters.max}
              placeholder="3500"
              onChange={(e) => change('max', e.target.value)}
            />
          </label>
        </div>
      </fieldset>
      {select(
        'designer',
        'designer',
        ['Studio Forma', 'Materia', 'Atelier Luce', 'SHOPXT Editions'].map(
          (v) => ({ value: v, label: v }),
        ),
      )}
      {select(
        'material',
        'material',
        materialValues.map((k) => ({ value: k, label: t(k) })),
      )}
      {select(
        'color',
        'color',
        (['natural', 'warm', 'olive'] as const).map((k) => ({
          value: k,
          label: t(k),
        })),
      )}
      {!onlyNew && (
        <label className="checkbox">
          <input
            type="checkbox"
            checked={!!filters.fresh}
            onChange={(e) => change('fresh', e.target.checked ? '1' : '')}
          />
          {t('onlyNew')}
        </label>
      )}
      <label className="checkbox">
        <input
          type="checkbox"
          checked={!!filters.available}
          onChange={(e) => change('available', e.target.checked ? '1' : '')}
        />
        {t('onlyAvailable')}
      </label>
    </>
  );
  const active = (Object.entries(filters) as [keyof Filters, string][]).filter(
    ([k, v]) =>
      v &&
      k !== 'sort' &&
      !(k === 'category' && category) &&
      !(k === 'fresh' && onlyNew),
  );
  const filterLabel = (key: keyof Filters, value: string) =>
    key === 'fresh'
      ? t('onlyNew')
      : key === 'available'
        ? t('onlyAvailable')
        : key === 'min'
          ? `${t('price')} ≥ €${value}`
          : key === 'max'
            ? `${t('price')} ≤ €${value}`
            : ['category', 'material', 'color', 'subcategory'].includes(key) &&
                value in
                  {
                    ...Object.fromEntries(materialValues.map((k) => [k, true])),
                    furniture: true,
                    lighting: true,
                    accessories: true,
                    seating: true,
                    tables: true,
                    natural: true,
                    warm: true,
                    olive: true,
                  }
              ? t(value as MessageKey)
              : value;
  return (
    <div className="container page catalogue-page">
      <Breadcrumbs
        items={[
          {
            label: t('shop'),
            href: category || onlyNew ? '/shop/' : undefined,
          },
          ...(category || onlyNew ? [{ label: title }] : []),
        ]}
      />
      <div data-tour="new" className="page-intro">
        <h1>{title}</h1>
        <p>{t('catalogueBody')}</p>
      </div>
      <div data-tour="catalogue" className="catalogue-toolbar">
        <p role="status">
          {list.length} {t('results')}
        </p>
        <button
          data-tour="filters"
          className="button secondary mobile-filter"
          onClick={() => setDrawer(true)}
        >
          <SlidersHorizontal size={17} />
          {t('filters')}
          {active.length > 0 ? ` (${active.length})` : ''}
        </button>
        <label className="sort-control">
          <span>{t('sort')}</span>
          <select
            value={filters.sort}
            onChange={(e) => change('sort', e.target.value)}
          >
            {(
              [
                ['recommended', 'recommended'],
                ['new', 'newest'],
                ['low', 'priceLow'],
                ['high', 'priceHigh'],
                ['name', 'nameAZ'],
              ] as const
            ).map(([value, label]) => (
              <option key={value} value={value}>
                {t(label)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="catalogue-layout">
        <aside className="filter-sidebar">{filterContent}</aside>
        <div className="catalogue-results">
          {active.length > 0 && (
            <div className="filter-chips">
              {active.map(([k, v]) => (
                <button
                  key={k}
                  onClick={() => change(k, '')}
                  aria-label={`${t('removeFilter')}: ${filterLabel(k, v)}`}
                >
                  {filterLabel(k, v)}
                  <X size={13} />
                </button>
              ))}
            </div>
          )}
          {list.length ? (
            <>
              <ProductGrid products={list.slice(0, limit)} />
              {list.length > limit && (
                <div data-tour="more" className="load-more">
                  <button
                    className="button secondary"
                    onClick={() => setLimit((l) => l + 12)}
                  >
                    {t('loadMore')}
                  </button>
                  <p className="small muted">
                    {Math.min(limit, list.length)} / {list.length}
                  </p>
                </div>
              )}
            </>
          ) : (
            <>
              <EmptyState title={t('noResults')} body={t('noResultsBody')} />
              <button
                className="button secondary"
                onClick={() => setFilters(base)}
              >
                {t('clearAll')}
              </button>
            </>
          )}
        </div>
      </div>
      <Dialog
        open={drawer}
        onClose={() => setDrawer(false)}
        title={t('filters')}
        side
      >
        <div className="mobile-filter-content">
          {filterContent}
          <button className="button full" onClick={() => setDrawer(false)}>
            {t('filterResults')} ({list.length})
          </button>
        </div>
      </Dialog>
    </div>
  );
}
