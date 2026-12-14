'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, ArrowLeft } from 'lucide-react';
import { useDemo } from '@/store/demo-store';
import { calculateTotals } from '@/services/cart-service';
import { simulateOrder, validPostalCode } from '@/services/checkout-service';
import { BasketItems, TotalRows } from '@/components/cart/basket';
import { Breadcrumbs, EmptyState } from '@/components/common/ui';
import { money } from '@/lib/format';
import type { MessageKey } from '@/lib/i18n';
const blank = {
  firstName: '',
  lastName: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  country: 'IT',
};
type Fields = typeof blank;
export function CheckoutPage() {
  const { t, locale, cart, coupon, clearCart, setOrder, tourTarget } =
    useDemo();
  const router = useRouter();
  const [currentStep, setStep] = useState(0);
  const step =
    tourTarget === 'shipping'
      ? 1
      : tourTarget === 'review'
        ? 2
        : tourTarget
          ? 0
          : currentStep;
  const [entered, setData] = useState<Fields>(blank);
  const data = tourTarget
    ? {
        ...blank,
        firstName: 'Alex',
        lastName: 'Esempio',
        email: 'alex@example.test',
        address: 'Via Esempio 10',
        city: 'Milano',
        postalCode: '20100',
      }
    : entered;
  const [errors, setErrors] = useState<
    Partial<Record<keyof Fields, MessageKey>>
  >({});
  const [method, setMethod] = useState<'standard' | 'express'>('standard');
  const [busy, setBusy] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const totals = calculateTotals(cart, coupon, method);
  const go = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => {
      heading.current?.focus();
      heading.current?.scrollIntoView({ block: 'center', behavior: 'instant' });
    });
  };
  const validate = () => {
    const e: Partial<Record<keyof Fields, MessageKey>> = {};
    for (const key of Object.keys(data) as (keyof Fields)[])
      if (!data[key].trim()) e[key] = 'required';
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      e.email = 'invalidEmail';
    if (data.postalCode && !validPostalCode(data.country, data.postalCode))
      e.postalCode = 'invalidPostal';
    setErrors(e);
    if (Object.keys(e).length) {
      requestAnimationFrame(() =>
        document.getElementById(`checkout-${Object.keys(e)[0]}`)?.focus(),
      );
      return false;
    }
    return true;
  };
  const field = (key: keyof Fields) => (
    <label className={`field ${key === 'address' ? 'span-two' : ''}`} key={key}>
      {t(key as MessageKey)}
      <input
        data-tour={key === 'address' ? 'address' : undefined}
        id={`checkout-${key}`}
        aria-label={t(key as MessageKey)}
        value={data[key]}
        type={key === 'email' ? 'email' : 'text'}
        inputMode={key === 'postalCode' ? 'numeric' : undefined}
        autoComplete="off"
        maxLength={key === 'postalCode' ? 5 : 150}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `error-${key}` : undefined}
        required
        onChange={(e) => setData((old) => ({ ...old, [key]: e.target.value }))}
      />
      {errors[key] && (
        <span className="error small" id={`error-${key}`}>
          {t(errors[key]!)}
        </span>
      )}
    </label>
  );
  return (
    <div className="container page checkout-page">
      <Breadcrumbs
        items={[{ label: t('cart'), href: '/cart/' }, { label: t('checkout') }]}
      />
      <h1>{t('checkoutTitle')}</h1>

      {!cart.length ? (
        <EmptyState title={t('emptyCart')} body={t('emptyCartBody')} />
      ) : (
        <>
          <p className="small muted">{t('demoNotice')}</p>
          <ol data-tour="checkout" className="checkout-steps">
            {(
              ['contactDelivery', 'shippingMethod', 'reviewOrder'] as const
            ).map((s, i) => (
              <li
                key={s}
                className={step === i ? 'current' : step > i ? 'completed' : ''}
                aria-current={step === i ? 'step' : undefined}
              >
                <span>{step > i ? <Check size={16} /> : i + 1}</span>
                {t(s)}
              </li>
            ))}
          </ol>
          <div className="commerce-layout">
            <section className="checkout-form">
              <h2 ref={heading} tabIndex={-1}>
                {t(
                  (
                    [
                      'contactDelivery',
                      'shippingMethod',
                      'reviewOrder',
                    ] as const
                  )[step],
                )}
              </h2>
              {step === 0 ? (
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (validate()) go(1);
                  }}
                >
                  <div className="form-grid">
                    {(
                      [
                        'firstName',
                        'lastName',
                        'email',
                        'address',
                        'city',
                        'postalCode',
                      ] as const
                    ).map(field)}
                    <label className="field">
                      {t('country')}
                      <select
                        value={data.country}
                        onChange={(e) =>
                          setData((old) => ({
                            ...old,
                            country: e.target.value,
                          }))
                        }
                      >
                        {(
                          [
                            ['IT', 'italy'],
                            ['DE', 'germany'],
                            ['FR', 'france'],
                          ] as const
                        ).map(([v, k]) => (
                          <option key={v} value={v}>
                            {t(k)}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>
                  {Object.keys(errors).length > 0 && (
                    <p className="error" role="alert">
                      {t('formErrors')}
                    </p>
                  )}
                  <button className="button" type="submit">
                    {t('next')}
                  </button>
                </form>
              ) : step === 1 ? (
                <>
                  <fieldset data-tour="shipping" className="delivery-options">
                    <legend className="sr-only">{t('shippingMethod')}</legend>
                    {(['standard', 'express'] as const).map((m) => (
                      <label className={method === m ? 'selected' : ''} key={m}>
                        <input
                          type="radio"
                          name="delivery"
                          checked={method === m}
                          onChange={() => setMethod(m)}
                        />
                        <span>
                          <strong>{t(m)}</strong>
                          <small>
                            {t(
                              m === 'standard' ? 'standardTime' : 'expressTime',
                            )}
                          </small>
                        </span>
                        <strong>
                          {money(
                            calculateTotals(cart, coupon, m).shipping,
                            locale,
                          )}
                        </strong>
                      </label>
                    ))}
                  </fieldset>
                  <p className="small muted">{t('shippingNotice')}</p>
                  <div className="form-actions">
                    <button className="text-link" onClick={() => go(0)}>
                      <ArrowLeft size={17} />
                      {t('back')}
                    </button>
                    <button className="button" onClick={() => go(2)}>
                      {t('next')}
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <div data-tour="review" className="review-details">
                    <h3>{t('contactDelivery')}</h3>
                    <p>
                      {data.firstName} {data.lastName}
                      <br />
                      {data.email}
                      <br />
                      {data.address}, {data.postalCode} {data.city}
                      <br />
                      {t(
                        data.country === 'IT'
                          ? 'italy'
                          : data.country === 'DE'
                            ? 'germany'
                            : 'france',
                      )}
                    </p>

                    <h3>{t('shippingMethod')}</h3>
                    <p>
                      {t(method)} ·{' '}
                      {t(
                        method === 'standard' ? 'standardTime' : 'expressTime',
                      )}
                    </p>
                  </div>
                  <BasketItems items={cart} editable={false} />
                  <div className="form-actions">
                    <button
                      className="text-link"
                      disabled={busy}
                      onClick={() => go(1)}
                    >
                      <ArrowLeft size={17} />
                      {t('back')}
                    </button>
                    <button
                      className="button"
                      disabled={busy}
                      onClick={() => {
                        if (busy) return;
                        setBusy(true);
                        const summary = simulateOrder(cart, coupon, method);
                        setData(blank);
                        setOrder(summary);
                        clearCart();
                        router.push('/order-confirmation/');
                      }}
                    >
                      {t('simulate')}
                    </button>
                  </div>
                </>
              )}
            </section>
            <aside className="order-summary">
              <h2>{t('reviewOrder')}</h2>
              <TotalRows totals={totals} />

              <p className="small muted">{t('shippingNotice')}</p>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}
export function ConfirmationPage() {
  const { t, order: placed, cart, coupon, tourTarget } = useDemo();
  const order =
    tourTarget === 'confirmation'
      ? {
          reference: 'SHOPXT-DEMO',
          items: cart,
          totals: calculateTotals(cart, coupon),
        }
      : placed;
  return (
    <div className="container page confirmation-page">
      {order ? (
        <>
          <div data-tour="confirmation" className="confirmation-heading">
            <Check size={36} strokeWidth={1} />
            <h1>{t('orderSuccess')}</h1>
            <p>{t('orderNotice')}</p>
            <p className="order-reference">
              {t('orderReference')}: <strong>{order.reference}</strong>
            </p>
          </div>
          <div className="commerce-layout">
            <BasketItems items={order.items} editable={false} />
            <aside className="order-summary">
              <TotalRows totals={order.totals} />
              <Link href="/shop/" className="button full">
                {t('continueShopping')}
              </Link>
            </aside>
          </div>
        </>
      ) : (
        <>
          <h1>{t('reviewOrder')}</h1>
          <EmptyState title={t('noOrder')} />
        </>
      )}
    </div>
  );
}
