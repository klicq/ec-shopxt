'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useDemo } from '@/store/demo-store';
import { searchProducts } from '@/services/catalogue-service';
import { money, normalize } from '@/lib/format';
import { Dialog } from '@/components/common/ui';
export function SearchDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { t, locale, recent, addSearch, clearSearch, tourTarget } = useDemo();
  const [enteredQuery, setQuery] = useState('');
  const query =
    tourTarget === 'results'
      ? 'Modulo'
      : tourTarget === 'search'
        ? ''
        : enteredQuery;
  const router = useRouter();
  const matches = query.trim() ? searchProducts(query) : [];
  const submit = (q: string) => {
    if (!q.trim()) return;
    addSearch(q);
    onClose();
    router.push(`/shop/?q=${encodeURIComponent(q.trim())}`);
  };
  return (
    <Dialog open={open} title={t('search')} onClose={onClose} wide>
      <form
        className="search-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit(query);
        }}
      >
        <Search size={22} />
        <input
          aria-label={t('search')}
          data-autofocus
          placeholder={t('searchPlaceholder')}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          maxLength={80}
        />
        <button className="button" type="submit">
          {t('search')}
        </button>
      </form>
      {query.trim() ? (
        <>
          <p className="small muted">
            {matches.length} {t('results')}
          </p>
          <div data-tour="results" className="search-results">
            {matches.slice(0, 5).map((p) => (
              <Link
                key={p.id}
                href={`/product/${p.slug}/`}
                onClick={() => {
                  addSearch(query);
                  onClose();
                }}
              >
                <img src={p.images[0]} alt="" width={65} height={80} />
                <span>
                  {p.name[locale]}
                  <small>{p.designer}</small>
                </span>
                <span>{money(p.price, locale)}</span>
              </Link>
            ))}
          </div>
          {!matches.length && <p>{t('noResultsBody')}</p>}
          <div className="search-categories">
            {(['furniture', 'lighting', 'accessories'] as const)
              .filter(
                (k) =>
                  normalize(t(k)).includes(normalize(query)) ||
                  normalize(k).includes(normalize(query)),
              )
              .map((k) => (
                <Link key={k} href={`/shop/${k}/`} onClick={onClose}>
                  {t(k)}
                </Link>
              ))}
          </div>
          {matches.length > 0 && (
            <button className="text-link" onClick={() => submit(query)}>
              {t('seeResults')} ({matches.length})
            </button>
          )}
        </>
      ) : (
        <div data-tour="search" className="search-suggestions">
          <p>{t('emptySearch')}</p>
          <h3>{t('suggested')}</h3>
          <div>
            {['Modulo', 'Travertino', 'Studio Forma', 'Alba'].map((s) => (
              <button key={s} onClick={() => setQuery(s)}>
                {s}
              </button>
            ))}
          </div>
          {recent.length > 0 && (
            <>
              <h3>{t('recent')}</h3>
              <div>
                {recent.map((s) => (
                  <button key={s} onClick={() => setQuery(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <button className="text-link" onClick={clearSearch}>
                {t('clearRecent')}
              </button>
            </>
          )}
        </div>
      )}
    </Dialog>
  );
}
