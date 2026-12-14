'use client';
import Link from 'next/link';
import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
  type KeyboardEvent,
} from 'react';
import { ArrowRight, Minus, Plus, X } from 'lucide-react';
import { useDemo } from '@/store/demo-store';
export function TextLink({
  href,
  children,
  className = '',
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link className={`text-link ${className}`} href={href}>
      {children}
      <ArrowRight size={18} aria-hidden="true" />
    </Link>
  );
}
export function SectionHeading({
  title,
  body,
  action,
}: {
  title: string;
  body?: string;
  action?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {body && <p>{body}</p>}
      </div>
      {action}
    </div>
  );
}
export function Photo({
  src,
  alt,
  className = '',
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={src}
      alt={alt}
      width={1600}
      height={1100}
      className={`photo ${className}`}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
export function Dialog({
  open,
  onClose,
  title,
  children,
  side = false,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  side?: boolean;
  wide?: boolean;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const label = useId();
  const trapFocus = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key !== 'Tab') return;
    const controls = [
      ...event.currentTarget.querySelectorAll<HTMLElement>(
        'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex="0"]',
      ),
    ].filter((el) => el.getClientRects().length > 0);
    const first = controls[0],
      last = controls[controls.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
  };
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        dialog.close();
        document.body.style.overflow = previous;
      };
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      aria-labelledby={label}
      className={`dialog ${side ? 'drawer' : ''} ${wide ? 'wide' : ''}`}
      onCancel={onClose}
      onKeyDown={trapFocus}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          const r = e.currentTarget.getBoundingClientRect();
          if (
            e.clientX < r.left ||
            e.clientX > r.right ||
            e.clientY < r.top ||
            e.clientY > r.bottom
          )
            onClose();
        }
      }}
    >
      <div className="dialog-heading">
        <h2 id={label}>{title}</h2>
        <CloseButton onClick={onClose} />
      </div>
      {open && children}
    </dialog>
  );
}
export function CloseButton({ onClick }: { onClick: () => void }) {
  const { t } = useDemo();
  return (
    <button className="icon-button" onClick={onClick} aria-label={t('close')}>
      <X size={22} />
    </button>
  );
}
export function Quantity({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  const { t } = useDemo();
  return (
    <div className="quantity" role="group" aria-label={t('quantity')}>
      <button
        aria-label={t('decrease')}
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
      >
        <Minus size={16} />
      </button>
      <output aria-label={t('quantity')}>{value}</output>
      <button
        aria-label={t('increase')}
        disabled={value >= 10}
        onClick={() => onChange(value + 1)}
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
export function EmptyState({ title, body }: { title: string; body?: string }) {
  const { t } = useDemo();
  return (
    <div className="empty-state">
      <span className="empty-mark" aria-hidden="true">
        CV
      </span>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
      <Link href="/shop/" className="button">
        {t('browse')}
        <ArrowRight size={18} />
      </Link>
    </div>
  );
}
export function Breadcrumbs({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  const { t } = useDemo();
  return (
    <nav className="breadcrumbs" aria-label={t('home')}>
      <Link href="/">{t('home')}</Link>
      {items.map((item, i) => (
        <span key={i}>
          <span aria-hidden="true">/</span>
          {item.href ? (
            <Link href={item.href}>{item.label}</Link>
          ) : (
            <span aria-current="page">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
export function ConfirmDialog({
  open,
  title,
  onClose,
  onConfirm,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const { t } = useDemo();
  return (
    <Dialog open={open} title={title} onClose={onClose}>
      <div className="confirm-actions">
        <button className="button secondary" onClick={onClose}>
          {t('cancel')}
        </button>
        <button
          className="button"
          onClick={() => {
            onConfirm();
            onClose();
          }}
        >
          {t('confirm')}
        </button>
      </div>
    </Dialog>
  );
}
