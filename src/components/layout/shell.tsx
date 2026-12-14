'use client';
import Link from 'next/link';
import { useState, type ReactNode } from 'react';
import {
  Heart,
  Menu,
  Search,
  ShoppingBag,
  ChevronDown,
  ArrowRight,
} from 'lucide-react';
import { useDemo } from '@/store/demo-store';
import { collections } from '@/data/collections';
import { SearchDialog } from '@/components/navigation/search';
import { BasketDrawer } from '@/components/cart/basket';
import { ConfirmDialog, Dialog } from '@/components/common/ui';
import { LanguageMenu } from '@/lib/LanguageMenu';
import { phrase } from '@/lib/i18n';
function Language() {
  const { locale, setLocale } = useDemo();
  return <LanguageMenu value={locale} onChange={setLocale}/>;
}
export function Shell({ children }: { children: ReactNode }) {
  const { t, locale, cart, wishlist, setCartOpen, notice, reset, tourTarget } =
    useDemo();
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState<'furniture' | 'collections' | null>(null);
  const [search, setSearch] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);
  const count = cart.reduce((n, i) => n + i.quantity, 0);
  const links = [
    ['new', '/shop/new/'],
    ['furniture', '/shop/furniture/'],
    ['lighting', '/shop/lighting/'],
    ['accessories', '/shop/accessories/'],
    ['collections', '/collections/'],
    ['journal', '/journal/'],
  ] as const;
  return (
    <>
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <div className="announcement">
        <Link href="/collections/abitare-contemporaneo/">
          <strong>{t('demoLabel')}</strong> {t('announcement')}
          <ArrowRight size={13} />
        </Link>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button
            className="icon-button mobile-toggle"
            aria-label={t('menu')}
            onClick={() => setMenu(true)}
          >
            <Menu size={23} />
          </button>
          <Link href="/" className="wordmark" aria-label="SHOPXT home">
            SHOPXT<span className="wordmark-dot">.</span>
          </Link>
          <nav className="desktop-nav" aria-label={t('menu')}>
            {links.map(([key, url]) => (
              <div key={key}>
                <Link href={url}>{t(key)}</Link>
                {(key === 'furniture' || key === 'collections') && (
                  <button
                    className="nav-expand"
                    aria-label={`${t('menu')} ${t(key)}`}
                    aria-expanded={mega === key}
                    onClick={() => setMega(key)}
                  >
                    <ChevronDown size={12} />
                  </button>
                )}
              </div>
            ))}
          </nav>
          <div className="header-actions">
            <button
              className="icon-button desktop-action"
              aria-label={t('search')}
              onClick={() => setSearch(true)}
            >
              <Search size={21} />
            </button>
            <div className="desktop-language">
              <Language />
            </div>
            <Link
              className="icon-button desktop-action"
              href="/wishlist/"
              aria-label={`${t('wishlist')} (${wishlist.length})`}
            >
              <Heart size={21} />
              {wishlist.length > 0 && (
                <span className="counter">{wishlist.length}</span>
              )}
            </Link>
            <button
              className="icon-button"
              aria-label={`${t('cart')} (${count})`}
              onClick={() => setCartOpen(true)}
            >
              <ShoppingBag size={21} />
              {count > 0 && <span className="counter">{count}</span>}
            </button>
          </div>
        </div>
      </header>
      <Dialog
        open={mega !== null}
        onClose={() => setMega(null)}
        title={t(mega ?? 'collections')}
        wide
      >
        <div className="mega-content">
          <div>
            {mega === 'furniture' ? (
              <>
                <Link
                  href="/shop/furniture/?subcategory=seating"
                  onClick={() => setMega(null)}
                >
                  {t('seating')}
                </Link>
                <Link
                  href="/shop/furniture/?subcategory=tables"
                  onClick={() => setMega(null)}
                >
                  {t('tables')}
                </Link>
                <Link href="/shop/furniture/" onClick={() => setMega(null)}>
                  {t('furniture')}
                </Link>
              </>
            ) : (
              collections.map((c) => (
                <Link
                  key={c.slug}
                  href={`/collections/${c.slug}/`}
                  onClick={() => setMega(null)}
                >
                  {c.name[locale]}
                </Link>
              ))
            )}
            <Link href="/designers/" onClick={() => setMega(null)}>
              {t('designers')}
            </Link>
          </div>
          <Link
            className="mega-image"
            href="/collections/materia-naturale/"
            onClick={() => setMega(null)}
          >
            <img
              src="/images/materia.webp"
              width={600}
              height={400}
              alt={t('naturalTitle')}
            />
            <span>{t('naturalSubtitle')}</span>
            <small>{t('naturalBody')}</small>
          </Link>
        </div>
      </Dialog>
      <Dialog
        open={menu}
        onClose={() => setMenu(false)}
        title="SHOPXT."
        side
      >
        <nav className="mobile-nav" aria-label={t('menu')}>
          {links.map(([key, url]) =>
            key === 'furniture' || key === 'collections' ? (
              <details key={key}>
                <summary>
                  {t(key)}
                  <ChevronDown size={20} />
                </summary>
                <Link href={url} onClick={() => setMenu(false)}>
                  {t(key)}
                </Link>
                {key === 'furniture' ? (
                  <>
                    <Link
                      href="/shop/furniture/?subcategory=seating"
                      onClick={() => setMenu(false)}
                    >
                      {t('seating')}
                    </Link>
                    <Link
                      href="/shop/furniture/?subcategory=tables"
                      onClick={() => setMenu(false)}
                    >
                      {t('tables')}
                    </Link>
                  </>
                ) : (
                  collections.map((c) => (
                    <Link
                      key={c.slug}
                      href={`/collections/${c.slug}/`}
                      onClick={() => setMenu(false)}
                    >
                      {c.name[locale]}
                    </Link>
                  ))
                )}
              </details>
            ) : (
              <Link key={key} href={url} onClick={() => setMenu(false)}>
                {t(key)}
              </Link>
            ),
          )}
          <button
            onClick={() => {
              setMenu(false);
              setSearch(true);
            }}
          >
            <Search size={20} />
            {t('search')}
          </button>
          <Link href="/wishlist/" onClick={() => setMenu(false)}>
            <Heart size={20} />
            {t('wishlist')} ({wishlist.length})
          </Link>
          <Language />
        </nav>
      </Dialog>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="container footer-top">
          <div className="footer-brand">
            <Link href="/" className="wordmark">
              SHOPXT.
            </Link>
            <p>{t('brandDescription')}</p>
            <p className="footer-tagline">
              {locale === 'it' ? 'L’arte di abitare.' : phrase(locale,'The art of living.')}
            </p>
          </div>
          <div>
            <h2>{t('discover')}</h2>
            <Link href="/shop/">{t('shop')}</Link>
            <Link href="/shop/furniture/">{t('furniture')}</Link>
            <Link href="/shop/lighting/">{t('lighting')}</Link>
            <Link href="/shop/accessories/">{t('accessories')}</Link>
            <Link href="/collections/">{t('collections')}</Link>
          </div>
          <div>
            <h2>{t('information')}</h2>
            <Link href="/about/">{t('about')}</Link>
            <Link href="/designers/">{t('designers')}</Link>
            <Link href="/contact/">{t('contact')}</Link>
            <Link href="/journal/">{t('journal')}</Link>
            <Link href="/shipping-returns/">{t('shipping')}</Link>
            <Link href="/faq/">{t('faq')}</Link>
          </div>
          <div data-tour="prefs" className="footer-language">
            <h2>{t('language')}</h2>
            <Language />
            <Link href="/privacy/">{t('privacy')}</Link>
            <button className="text-link" onClick={() => setResetOpen(true)}>
              {t('reset')}
            </button>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} SHOPXT</span>
          <p>{t('demo')}</p>
        </div>
      </footer>
      <SearchDialog
        open={search || tourTarget === 'search' || tourTarget === 'results'}
        onClose={() => setSearch(false)}
      />
      <BasketDrawer />
      <ConfirmDialog
        open={resetOpen}
        title={t('resetConfirm')}
        onClose={() => setResetOpen(false)}
        onConfirm={reset}
      />
      <div
        className={`toast ${notice ? 'visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {notice}
      </div>
    </>
  );
}
