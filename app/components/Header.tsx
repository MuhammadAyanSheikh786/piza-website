'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useCart } from '@/lib/cart-context';
import { useTheme } from '@/lib/theme-context';

gsap.registerPlugin(useGSAP);

const navLinks = [
  { label: 'Menu', href: '#menu', num: '01' },
  { label: 'Our Story', href: '#story', num: '02' },
  { label: 'Testimonials', href: '#testimonials', num: '03' },
  { label: 'Contact', href: '#footer', num: '04' },
];

export default function Header() {
  const { totalItems, setIsOpen } = useCart();
  const { dark, toggle } = useTheme();
  const headerRef = useRef<HTMLElement>(null);
  const cartBadgeRef = useRef<HTMLSpanElement>(null);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const prevTotal = useRef(totalItems);

  /* ── Entrance ────────────────────────────────────── */
  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0.15 });
    tl.fromTo(
      headerRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }
    );
  }, []);

  /* ── Scroll detection ────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Body lock ───────────────────────────────────── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  /* ── Cart badge bounce ───────────────────────────── */
  useEffect(() => {
    if (totalItems > prevTotal.current && cartBadgeRef.current) {
      gsap.fromTo(
        cartBadgeRef.current,
        { scale: 1.6 },
        { scale: 1, duration: 0.5, ease: 'elastic.out(1.2, 0.5)' }
      );
    }
    prevTotal.current = totalItems;
  }, [totalItems]);

  /* ── Mobile menu stagger ─────────────────────────── */
  useGSAP(
    () => {
      if (!mobileNavRef.current || !mobileOpen) return;
      const items = mobileNavRef.current.querySelectorAll('[data-link]');
      gsap.fromTo(
        items,
        { opacity: 0, x: 24 },
        { opacity: 1, x: 0, duration: 0.4, stagger: 0.055, ease: 'power2.out', delay: 0.12 }
      );
    },
    { dependencies: [mobileOpen] }
  );

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  return (
    <>
      {/* ─── HEADER ──────────────────────────────────── */}
      <header
        ref={headerRef}
        className={`sticky top-0 z-50 w-full transition-all duration-500 ease-out will-change-transform ${
          scrolled
            ? 'bg-surface-deep-accent/[0.97] backdrop-blur-2xl shadow-[0_1px_40px_rgba(0,0,0,0.12)]'
            : 'bg-surface-deep-accent'
        }`}
        style={{ opacity: 0 }}            /* GSAP controls opacity */
      >
        {/* Top accent line */}
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-coral-cta/25 to-transparent"
        />

        <div className="page-container flex items-center justify-between h-[56px] sm:h-[60px] md:h-[68px] lg:h-[76px]">
          {/* ── LOGO ────────────────────────────────── */}
          <a
            href="#"
            className="group flex items-center gap-2 sm:gap-2.5 shrink-0"
            aria-label="AM Pizza home"
          >
            <span className="relative flex h-8 w-8 sm:h-9 sm:w-9 lg:h-10 lg:w-10 items-center justify-center rounded-full bg-coral-cta text-bone-white shadow-lg shadow-coral-cta/25 transition-all duration-300 group-hover:scale-105 group-hover:shadow-coral-cta/40">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="lg:h-[18px] lg:w-[18px]"
              >
                <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z" />
              </svg>
            </span>
            <span className="font-display text-[18px] sm:text-[20px] lg:text-[22px] font-bold uppercase tracking-[0.1em] text-bone-white leading-none select-none">
              AM<span className="text-coral-cta">.</span>
            </span>
          </a>

          {/* ── DESKTOP NAV ─────────────────────────── */}
          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative px-4 xl:px-5 py-2 font-sans text-[11px] xl:text-xs font-semibold uppercase tracking-[0.2em] text-bone-white/75 transition-colors duration-300 hover:text-bone-white"
              >
                {link.label}
                <span
                  aria-hidden
                  className="absolute left-4 right-4 -bottom-px h-px origin-left scale-x-0 bg-coral-cta transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* ── RIGHT CLUSTER ───────────────────────── */}
          <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-2.5">
            {/* Reserve CTA */}
            <a
              href="#contact"
              className="group hidden lg:inline-flex items-center gap-2 rounded-full bg-coral-cta px-5 xl:px-6 py-2.5 font-sans text-[11px] xl:text-xs font-bold uppercase tracking-[0.14em] text-bone-white shadow-lg shadow-coral-cta/20 transition-all duration-300 hover:bg-am-red hover:shadow-xl hover:shadow-am-red/25 active:scale-[0.97]"
            >
              Reserve
              <svg
                width="11"
                height="11"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            {/* Divider */}
            <div aria-hidden className="hidden lg:block h-5 w-px bg-bone-white/10" />

            {/* Cart */}
            <button
              onClick={() => setIsOpen(true)}
              className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-bone-white/[0.07] text-bone-white transition-all duration-300 hover:bg-coral-cta hover:shadow-lg hover:shadow-coral-cta/25 active:scale-[0.92]"
              aria-label={`Cart${totalItems ? `, ${totalItems} items` : ''}`}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="sm:h-[17px] sm:w-[17px]"
              >
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              {totalItems > 0 && (
                <span
                  ref={cartBadgeRef}
                  className="absolute -right-1 -top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-limoncello-yellow px-1 font-sans text-[9px] font-extrabold leading-none text-am-red-dark ring-[2.5px] ring-surface-deep-accent"
                >
                  {totalItems}
                </span>
              )}
            </button>

            {/* Theme toggle (desktop) */}
            <button
              onClick={toggle}
              className="hidden lg:flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-bone-white/[0.07] text-bone-white transition-all duration-300 hover:bg-bone-white/[0.15] active:scale-[0.92]"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:h-[17px] sm:w-[17px]">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sm:h-[17px] sm:w-[17px]">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-bone-white/[0.07] text-bone-white transition-all duration-300 hover:bg-bone-white/[0.15] lg:hidden"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              <div className="relative flex flex-col items-center justify-center w-4 h-4">
                <span
                  className={`absolute block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ease-out ${
                    mobileOpen
                      ? 'top-1/2 -translate-y-1/2 rotate-45'
                      : 'top-[3px]'
                  }`}
                />
                <span
                  className={`absolute top-1/2 -translate-y-1/2 block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ease-out ${
                    mobileOpen ? 'opacity-0 scale-x-0' : ''
                  }`}
                />
                <span
                  className={`absolute block h-[1.5px] w-full rounded-full bg-current transition-all duration-300 ease-out ${
                    mobileOpen
                      ? 'top-1/2 -translate-y-1/2 -rotate-45'
                      : 'bottom-[3px]'
                  }`}
                />
              </div>
            </button>
          </div>
        </div>

        {/* Bottom border on scroll */}
        <div
          aria-hidden
          className={`absolute inset-x-0 bottom-0 h-px bg-bone-white/[0.06] transition-opacity duration-500 ${
            scrolled ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </header>

      {/* ─── MOBILE OVERLAY ──────────────────────────── */}
      <div
        onClick={closeMobile}
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-sm transition-opacity duration-400 lg:hidden ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden
      />

      {/* ─── MOBILE PANEL ────────────────────────────── */}
      <aside
        className={`fixed right-0 top-0 z-50 h-dvh w-[min(360px,88vw)] flex flex-col bg-surface-deep-accent transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        role="dialog"
        aria-label="Mobile navigation"
        aria-modal={mobileOpen}
      >
        {/* Decorative blurs */}
        <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-coral-cta/[0.07] blur-[80px]" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-golden-crust/[0.06] blur-[60px]" />
        </div>

        {/* Panel header */}
        <div className="relative z-10 flex items-center justify-between px-6 h-[56px] sm:h-[60px] border-b border-bone-white/[0.06]">
          <a href="#" onClick={closeMobile} className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-coral-cta text-bone-white shadow-sm shadow-coral-cta/30">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z" />
              </svg>
            </span>
            <span className="font-display text-base font-bold uppercase tracking-[0.1em] text-bone-white">
              AM<span className="text-coral-cta">.</span>
            </span>
          </a>
          <button
            onClick={closeMobile}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-bone-white/[0.06] text-bone-white/70 transition-colors duration-200 hover:bg-bone-white/[0.12] hover:text-bone-white"
            aria-label="Close menu"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <nav
          ref={mobileNavRef}
          className="relative z-10 flex-1 overflow-y-auto px-5 py-7"
          aria-label="Mobile"
        >
          <div className="mb-5 flex items-center gap-3 px-2">
            <div className="h-px w-5 bg-coral-cta/40" />
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.3em] text-coral-cta/50">
              Navigate
            </span>
          </div>

          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMobile}
              data-link
              className="group flex items-center justify-between rounded-xl px-3 py-3.5 text-bone-white/80 transition-all duration-300 hover:bg-bone-white/[0.04] hover:text-bone-white hover:pl-4"
            >
              <span className="flex items-center gap-3.5">
                <span className="font-sans text-[10px] font-bold text-bone-white/20 tabular-nums w-4 text-center">
                  {link.num}
                </span>
                <span className="font-sans text-[13px] font-semibold uppercase tracking-[0.16em]">
                  {link.label}
                </span>
              </span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="shrink-0 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-50"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          ))}

          <div className="mt-7 px-1" data-link>
            <a
              href="#contact"
              onClick={closeMobile}
              className="flex w-full items-center justify-center gap-2.5 rounded-full bg-coral-cta py-3.5 font-sans text-[11px] font-bold uppercase tracking-[0.15em] text-bone-white shadow-lg shadow-coral-cta/20 transition-all duration-300 hover:bg-am-red active:scale-[0.98]"
            >
              Reserve a Table
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        </nav>

        {/* Panel footer */}
        <div className="relative z-10 border-t border-bone-white/[0.06] px-6 py-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-limoncello-yellow/60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-limoncello-yellow" />
            </span>
            <span className="font-sans text-[9px] font-bold uppercase tracking-[0.2em] text-limoncello-yellow/80">
              Open now &middot; Until 10 PM
            </span>
          </div>
          <a
            href="tel:+12125550187"
            className="font-display text-[15px] font-bold tracking-tight text-bone-white transition-colors hover:text-coral-cta"
          >
            (212) 555-0187
          </a>
          <a
            href="mailto:hello@ampizza.com"
            className="mt-0.5 block font-sans text-[11px] text-bone-white/40 transition-colors hover:text-coral-cta"
          >
            hello@ampizza.com
          </a>
          <div className="mt-4 flex gap-2">
            {[
              { name: 'Instagram', letter: 'Ig' },
              { name: 'Facebook', letter: 'Fb' },
              { name: 'TikTok', letter: 'Tk' },
            ].map((s) => (
              <a
                key={s.name}
                href="#"
                aria-label={s.name}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-bone-white/[0.08] bg-bone-white/[0.02] text-bone-white/50 transition-all duration-300 hover:border-coral-cta/50 hover:bg-coral-cta hover:text-bone-white"
              >
                <span className="font-sans text-[8px] font-bold uppercase">
                  {s.letter}
                </span>
              </a>
            ))}
          </div>
          <div className="mt-4 flex">
            <button
              onClick={toggle}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-bone-white/[0.07] text-bone-white transition-all duration-300 hover:bg-bone-white/[0.15] active:scale-[0.92]"
              aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {dark ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}