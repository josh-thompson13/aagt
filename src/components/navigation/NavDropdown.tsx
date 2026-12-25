'use client';

import { ChevronDown } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import { LocaleLink } from '@/components/common/LocaleLink';

const items = [
  { href: '/business-loans', label: 'Business Loans' },
  { href: '/investment-loans', label: 'Investment Loans' },
  { href: '/second-mortgages', label: 'Second Mortgages' },
];

/** Keyboard, touch and hover accessible "Loan Products" menu. */
export function NavDropdown() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: hover and blur only mirror the real button's state
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!containerRef.current?.contains(event.relatedTarget as Node)) {
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        className="inline-flex items-center px-3 py-2 text-gray-600 hover:text-teal-700 hover:bg-teal-50 rounded-md text-sm md:text-base font-medium transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((value) => !value)}
      >
        Loan Products
        <ChevronDown
          className={`ml-1 h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      <div id={menuId} className={`absolute left-0 pt-2 w-60 z-20 ${open ? 'block' : 'hidden'}`}>
        <ul className="py-2 rounded-md shadow-lg bg-white border border-gray-100">
          {items.map((item) => (
            <li key={item.href}>
              <LocaleLink
                href={item.href}
                className="block px-4 py-2.5 text-gray-700 hover:bg-teal-50 hover:text-teal-700 focus:bg-teal-50 focus:text-teal-700 focus:outline-none whitespace-nowrap"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </LocaleLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
