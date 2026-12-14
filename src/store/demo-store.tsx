'use client';
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from 'react';
import { ProductTour } from '@/components/ProductTour';
import { productById } from '@/data/products';
import { isLanguage } from '@/lib/languages';
import { loadLocale, messages, type MessageKey } from '@/lib/i18n';
import { readStored, writeStored, resetStored } from '@/lib/persistence';
import { validateCart } from '@/services/cart-service';
import type { CartItem, DemoOrder, Locale } from '@/types';
interface State {
  tourTarget: string;
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: MessageKey) => string;
  ready: boolean;
  cart: CartItem[];
  add: (productId: string, variantId?: string, quantity?: number) => void;
  update: (id: string, variant: string, q: number) => void;
  remove: (id: string, variant: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWish: (id: string) => void;
  clearWish: () => void;
  recent: string[];
  addSearch: (query: string) => void;
  clearSearch: () => void;
  coupon: boolean;
  setCoupon: (value: boolean) => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  notice: string;
  announce: (message: string) => void;
  reset: () => void;
  order: DemoOrder | null;
  setOrder: (o: DemoOrder | null) => void;
}
const Context = createContext<State | null>(null);
export function DemoProvider({ children }: { children: ReactNode }) {
  const [locale, setActive] = useState<Locale>('it');
  const pending = useRef(0);
  const [notice, announce] = useState('');
  const setLocale = useCallback((next: Locale) => {
    const request = ++pending.current;
    if (messages[next]) {
      setActive(next);
      writeStored('language', next);
      return;
    }
    loadLocale(next).then(() => {
      if (pending.current === request) {
        setActive(next);
        writeStored('language',next);
      }
    }).catch(() => announce(next.toUpperCase() + ' ⚠'));
  }, []);
  const [tourTarget, setTourTarget] = useState('');
  const preview = [
    'drawer',
    'amount',
    'coupon',
    'basket',
    'checkout',
    'address',
    'shipping',
    'review',
    'confirmation',
  ].includes(tourTarget);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const [ready, setReady] = useState(false);
  const [coupon, setCoupon] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [order, setOrder] = useState<DemoOrder | null>(null);
  // Browser persistence must hydrate synchronously before a user can change the initial basket.
  // This one-time external-state read deliberately requires a hydration render.
  /* eslint-disable react-hooks/set-state-in-effect */
  useLayoutEffect(() => {
    const language = readStored('language');
    if (isLanguage(language)) setLocale(language);
    setCart(validateCart(readStored('cart')));
    const w = readStored('wishlist');
    if (Array.isArray(w))
      setWishlist([
        ...new Set(
          w.filter(
            (id): id is string => typeof id === 'string' && !!productById(id),
          ),
        ),
      ]);
    const r = readStored('recent');
    if (Array.isArray(r))
      setRecent(
        r
          .filter((s): s is string => typeof s === 'string' && s.length <= 80)
          .slice(0, 5),
      );
    setReady(true);
  }, [setLocale]);
  /* eslint-enable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (ready) {
      document.documentElement.lang = locale;
    }
  }, [locale, ready]);
  useEffect(() => {
    if (ready) writeStored('cart', cart);
  }, [cart, ready]);
  useEffect(() => {
    if (ready) writeStored('wishlist', wishlist);
  }, [wishlist, ready]);
  useEffect(() => {
    if (ready) writeStored('recent', recent);
  }, [recent, ready]);
  useEffect(() => {
    if (notice) {
      const timer = setTimeout(() => announce(''), 4500);
      return () => clearTimeout(timer);
    }
  }, [notice]);
  const t = (key: MessageKey) => messages[locale][key];
  const add = (productId: string, variantId = 'natural', quantity = 1) => {
    const p = productById(productId);
    if (
      !p?.available ||
      !p.variants.some((v) => v.id === variantId && v.available)
    )
      return;
    setCart((old) => {
      const existing = old.find(
        (i) => i.productId === productId && i.variantId === variantId,
      );
      return existing
        ? old.map((i) =>
            i === existing
              ? { ...i, quantity: Math.min(10, i.quantity + quantity) }
              : i,
          )
        : [
            ...old,
            {
              productId,
              variantId,
              quantity: Math.max(1, Math.min(10, quantity)),
            },
          ];
    });
    announce(t('added'));
    setCartOpen(true);
  };
  const update = (id: string, variant: string, q: number) =>
    setCart((old) =>
      old.map((i) =>
        i.productId === id && i.variantId === variant
          ? { ...i, quantity: Math.max(1, Math.min(10, Math.round(q))) }
          : i,
      ),
    );
  const remove = (id: string, variant: string) => {
    setCart((old) =>
      old.filter((i) => !(i.productId === id && i.variantId === variant)),
    );
    announce(t('removed'));
  };
  const toggleWish = (id: string) => {
    if (!productById(id)) return;
    announce(t(wishlist.includes(id) ? 'unsaved' : 'saved'));
    setWishlist((old) =>
      old.includes(id) ? old.filter((x) => x !== id) : [...old, id],
    );
  };
  const reset = () => {
    resetStored();
    setCart([]);
    setWishlist([]);
    setRecent([]);
    setCoupon(false);
    setOrder(null);
    setLocale('it');
    announce(messages.it.resetDone);
  };
  return (
    <Context.Provider
      value={{
        locale,
        setLocale,
        t,
        ready,
        // Tour examples change only the rendered values. Persistence observes the original state.
        tourTarget,
        cart: preview
          ? [{ productId: 'p01', variantId: 'natural', quantity: 1 }]
          : cart,
        add,
        update,
        remove,
        clearCart: () => {
          setCart([]);
          setCoupon(false);
        },
        wishlist: tourTarget === 'wishlist' ? ['p01', 'p02'] : wishlist,
        toggleWish,
        clearWish: () => {
          setWishlist([]);
          announce(t('wishlistCleared'));
        },
        recent: tourTarget === 'search' ? ['Studio Forma', 'Alba'] : recent,
        addSearch: (q) => {
          const query = q.trim().slice(0, 80);
          if (query)
            setRecent((old) =>
              [query, ...old.filter((s) => s !== query)].slice(0, 5),
            );
        },
        clearSearch: () => setRecent([]),
        coupon: preview
          ? !['drawer', 'amount', 'coupon'].includes(tourTarget)
          : coupon,
        setCoupon,
        cartOpen: tourTarget === 'drawer' || cartOpen,
        setCartOpen,
        notice,
        announce,
        reset,
        order,
        setOrder,
      }}
    >
      {children}
      <ProductTour it={locale === 'it'} preview={setTourTarget} />
    </Context.Provider>
  );
}
export function useDemo() {
  const value = useContext(Context);
  if (!value) throw new Error('DemoProvider missing');
  return value;
}
