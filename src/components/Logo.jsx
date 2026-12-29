'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** NaxaTV mark: a white N with an orange play triangle on a teal rounded square (public/brand/naxatv-mark.svg). */
export function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="nx-logo__mark">
      <rect width="64" height="64" rx="14" fill="#0f6e68" />
      <path d="M17 47V17l10 0 10 17V17h10v30H37L27 30v17z" fill="#ffffff" />
      <path d="M44 41l9 5.5-9 5.5z" fill="#ef7d2e" />
    </svg>
  );
}

/** NaxaTV logo → homepage (on the homepage it scrolls back to the top). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="nx-logo" aria-label="NaxaTV, home" onClick={onClick}>
      <LogoMark />
      <span className="nx-logo__text">
        <span className="nx-logo__name">Naxa</span>
        <span className="nx-logo__sub">TV</span>
      </span>
    </Link>
  );
}
