import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'gold' | 'secondary' | 'outline-light';

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    'bg-navy text-ivory border border-navy hover:bg-navy-mid hover:-translate-y-0.5 shadow-sm',
  gold:
    'bg-gradient-to-b from-[#C7A059] to-[#A67D38] text-white border border-[#9E7733] hover:from-[#D0AB64] hover:to-[#9B722E] hover:-translate-y-0.5 gold-btn-shadow',
  secondary:
    'bg-white text-navy border border-gold/55 hover:border-gold hover:bg-ivory-warm/60 hover:-translate-y-0.5',
  'outline-light':
    'bg-transparent text-ivory border border-gold-light/60 hover:bg-gold hover:text-navy hover:border-gold hover:-translate-y-0.5',
};

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2.5 rounded-md px-6 py-3 text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:opacity-50 disabled:pointer-events-none cursor-pointer';

interface LinkButtonProps {
  to: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
}

export function LinkButton({
  to,
  variant = 'primary',
  className = '',
  children,
}: LinkButtonProps) {
  return (
    <Link to={to} className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`}>
      {children}
    </Link>
  );
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function ActionButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ActionButtonProps) {
  return (
    <button className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

interface ExternalLinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  children: ReactNode;
}

export function ExternalLinkButton({
  variant = 'secondary',
  className = '',
  children,
  ...props
}: ExternalLinkButtonProps) {
  return (
    <a className={`${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${className}`} {...props}>
      {children}
    </a>
  );
}
