'use client';

import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const navLinks = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Reservations', href: '#contact' },
  { label: 'Gift Cards', href: '#' },
  { label: 'Catering', href: '#' },
];

const socials = [
  {
    name: 'Instagram',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="16" height="16">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.5 2.9h-2.3v7A10 10 0 0 0 22 12z" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M19.6 6.3a4.8 4.8 0 0 1-3-1.1 4.8 4.8 0 0 1-1.6-3h-3.2v12.6a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.1a5.7 5.7 0 0 0-.8-.1 5.8 5.8 0 1 0 5.8 5.8V8.5a8 8 0 0 0 4.6 1.5z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: '#',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
        <path d="M18.244 2H21.5l-7.13 8.15L23 22h-6.957l-4.49-5.857L6.4 22H3.144l7.63-8.72L2 2h7.115l4.057 5.346L18.244 2zm-2.44 18h1.86L8.27 4H6.29l9.514 16z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useGSAP(
    () => {
      const footerEls = sectionRef.current
        ? gsap.utils.toArray<HTMLElement>('.footer-el', sectionRef.current)
        : [];
      if (footerEls.length) {
        gsap.fromTo(
          footerEls,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 88%',
            },
          }
        );
      }

      // CTA strip subtle entrance
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 40, scale: 0.98 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ctaRef.current,
              start: 'top 90%',
            },
          }
        );
      }

      // Mega wordmark continuous subtle float
      gsap.to('.mega-mark', {
        y: -6,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: sectionRef }
  );

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => setSubscribed(false), 3000);
    setEmail('');
  };

  return (
    <footer
      id="footer"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-surface-dark-statement text-bone-white"
    >
      {/* Background layers */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-am-red-dark via-surface-dark-statement to-[#4a1525]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #fef6ee 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-coral-cta/[0.08] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-golden-crust/[0.10] blur-3xl"
      />

      {/* ============ CTA STRIP ============ */}
      <div className="page-container pt-16 md:pt-20 lg:pt-24">
        <div
          ref={ctaRef}
          className="relative overflow-hidden rounded-[28px] border border-bone-white/10 bg-gradient-to-br from-bone-white/[0.08] to-bone-white/[0.02] dark:from-dark-elevated/30 dark:to-dark-elevated/10 p-8 backdrop-blur-sm md:p-12 lg:p-14"
        >
          {/* Decorative blob */}
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-coral-cta/20 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-10 h-60 w-60 rounded-full bg-golden-crust/15 blur-3xl"
          />

          <div className="relative flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="footer-el mb-4 flex items-center gap-3">
                <span className="h-px w-10 bg-coral-cta" />
                <span className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-coral-cta">
                  Stay Hungry
                </span>
              </div>
              <h3 className="footer-el font-display text-[clamp(1.75rem,4.5vw,2.75rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-bone-white">
                Get a slice of news
                <span className="text-limoncello-yellow">.</span>
              </h3>
              <p className="footer-el mt-4 max-w-md font-sans text-sm leading-relaxed text-bone-white/70 md:text-base">
                Subscribe for seasonal menus, secret recipes, and exclusive
                guest-only offers. No spam, just{' '}
                <span className="text-bone-white">flavor</span>.
              </p>
            </div>

            <form
              onSubmit={handleSubscribe}
              className="footer-el flex w-full max-w-md flex-col gap-3 sm:flex-row lg:flex-shrink-0"
            >
              <div className="relative flex-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="w-full rounded-full border border-bone-white/15 bg-bone-white/5 dark:bg-dark-surface/60 py-3.5 pl-9 pr-4 font-sans text-sm text-bone-white placeholder:text-bone-white/40 backdrop-blur transition-all focus:border-coral-cta focus:bg-bone-white/10 focus:outline-none focus:ring-2 focus:ring-coral-cta/20"
                />
              </div>
              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-coral-cta px-6 py-3.5 font-sans text-sm font-semibold uppercase tracking-[0.1em] text-bone-white shadow-lg shadow-coral-cta/30 transition-all duration-300 hover:-translate-y-0.5 hover:bg-am-red hover:shadow-xl hover:shadow-am-red/40 active:translate-y-0 active:scale-[0.98]"
              >
                {subscribed ? (
                  <>
                    Subscribed
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </>
                ) : (
                  <>
                    Subscribe
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    >
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* ============ MAIN GRID ============ */}
      <div className="page-container relative py-16 md:py-20 lg:py-24">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-12 md:gap-8 lg:gap-12">
          {/* Brand column */}
          <div className="footer-el col-span-2 md:col-span-12 lg:col-span-5">
            <a
              href="#"
              className="inline-flex items-center gap-3"
              aria-label="AM Pizza home"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-coral-cta text-bone-white shadow-lg shadow-coral-cta/30">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z" />
                </svg>
              </span>
              <span className="font-display text-3xl font-bold uppercase tracking-[0.08em] text-bone-white md:text-4xl">
                AM <span className="text-coral-cta">Pizza</span>
              </span>
            </a>

            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-bone-white/65 md:text-[15px]">
              Hand-crafted artisanal pizza made with love and the finest
              imported Italian ingredients. A family recipe perfected since{' '}
              <span className="font-semibold text-bone-white">1987</span>.
            </p>

            {/* Socials */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  aria-label={s.name}
                  className="group flex h-10 w-10 items-center justify-center rounded-full border border-bone-white/15 bg-bone-white/[0.04] dark:border-dark-border text-bone-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-coral-cta hover:bg-coral-cta hover:text-bone-white hover:shadow-lg hover:shadow-coral-cta/30"
                >
                  {s.icon}
                </a>
              ))}
            </div>

            {/* Awards row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-bone-white/10 bg-bone-white/[0.04] dark:border-dark-border dark:bg-dark-surface/30 px-3.5 py-1.5">
                <span className="text-golden-crust">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z" />
                  </svg>
                </span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-bone-white/75">
                  4.9 · 2,300+ Reviews
                </span>
              </div>
              <div className="rounded-full border border-bone-white/10 bg-bone-white/[0.04] dark:border-dark-border dark:bg-dark-surface/30 px-3.5 py-1.5 font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-bone-white/75">
                D.O.P. Certified
              </div>
            </div>
          </div>

          {/* Explore column */}
          <div className="footer-el col-span-1 md:col-span-4 lg:col-span-2">
            <h3 className="mb-5 flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-coral-cta">
              <span className="h-px w-6 bg-coral-cta" />
              Explore
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 font-sans text-sm text-bone-white/65 transition-colors duration-300 hover:text-bone-white"
                  >
                    <span className="h-px w-0 bg-coral-cta transition-all duration-300 group-hover:w-4" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours column */}
          <div className="footer-el col-span-1 md:col-span-4 lg:col-span-2">
            <h3 className="mb-5 flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-coral-cta">
              <span className="h-px w-6 bg-coral-cta" />
              Hours
            </h3>
            <ul className="space-y-3 font-sans text-sm text-bone-white/65">
              <li className="flex items-center justify-between gap-3">
                <span>Mon &ndash; Thu</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Fri &ndash; Sat</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <span>Sunday</span>
              </li>
              <li className="mt-4 inline-flex items-center gap-2 rounded-full bg-limoncello-yellow/10 px-3 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-limoncello-yellow opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-limoncello-yellow" />
                </span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.15em] text-limoncello-yellow">
                  Open Now
                </span>
              </li>
            </ul>
          </div>

          {/* Visit column */}
          <div className="footer-el col-span-2 md:col-span-4 lg:col-span-3">
            <h3 className="mb-5 flex items-center gap-2 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-coral-cta">
              <span className="h-px w-6 bg-coral-cta" />
              Visit Us
            </h3>
            <ul className="space-y-4 font-sans text-sm text-bone-white/65">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral-cta/15 text-coral-cta">
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>
                  123 Mulberry Street
                  <br />
                  New York, NY 10013
                </span>
              </li>
              <li>
                <a
                  href="tel:+12125550187"
                  className="group flex items-center gap-3 text-bone-white/85 transition-colors hover:text-coral-cta"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral-cta/15 text-coral-cta transition-colors group-hover:bg-coral-cta group-hover:text-bone-white">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                  (212) 555-0187
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@ampizza.com"
                  className="group flex items-center gap-3 text-bone-white/85 transition-colors hover:text-coral-cta"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-coral-cta/15 text-coral-cta transition-colors group-hover:bg-coral-cta group-hover:text-bone-white">
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <polyline points="3 7 12 13 21 7" />
                    </svg>
                  </span>
                  hello@ampizza.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* ============ MEGA WORDMARK ============ */}
        <div
          aria-hidden
          className="footer-el mega-mark relative mt-16 select-none overflow-hidden md:mt-20 lg:mt-24"
        >
          <div className="flex items-center justify-center">
            <span
              className="font-display font-bold uppercase leading-none tracking-[-0.04em]"
              style={{
                fontSize: 'clamp(4rem, 18vw, 16rem)',
                background:
                  'linear-gradient(180deg, rgba(254,246,238,0.12) 0%, rgba(254,246,238,0.02) 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              AM Pizza
            </span>
          </div>
        </div>

        {/* ============ BOTTOM BAR ============ */}
        <div className="footer-el mt-10 border-t border-bone-white/10 pt-7 md:mt-12 md:pt-8">
          <div className="flex flex-col items-center justify-between gap-5 text-center md:flex-row md:text-left">
            <p className="font-sans text-xs text-bone-white/45">
              &copy; {new Date().getFullYear()} AM Pizza Co. &middot; All
              rights reserved &middot; Made with{' '}
              <span className="text-coral-cta">&hearts;</span> in AM Studio
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
              <a
                href="#"
                className="font-sans text-xs text-bone-white/45 transition-colors hover:text-bone-white/80"
              >
                Privacy Policy
              </a>
              <span className="hidden h-1 w-1 rounded-full bg-bone-white/20 md:inline-block" />
              <a
                href="#"
                className="font-sans text-xs text-bone-white/45 transition-colors hover:text-bone-white/80"
              >
                Terms of Service
              </a>
              <span className="hidden h-1 w-1 rounded-full bg-bone-white/20 md:inline-block" />
              <a
                href="#"
                className="font-sans text-xs text-bone-white/45 transition-colors hover:text-bone-white/80"
              >
                Accessibility
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
