'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Testimonial = {
  name: string;
  role: string;
  text: string;
  rating: number;
  highlight: string;
  accent: 'red' | 'gold' | 'olive' | 'coral';
};

const testimonials: Testimonial[] = [
  {
    name: 'Sarah M.',
    role: 'Food Critic',
    text: "The best Margherita I've had outside of Naples. The crust is perfectly charred and the ingredients taste incredibly fresh.",
    rating: 5,
    highlight: 'Margherita',
    accent: 'red',
  },
  {
    name: 'James L.',
    role: 'Regular Guest',
    text: 'Their Diavola pizza has the perfect amount of heat. You can tell they use real Calabrian chilies. Absolute game changer.',
    rating: 5,
    highlight: 'Diavola',
    accent: 'coral',
  },
  {
    name: 'Elena R.',
    role: 'Family Diner',
    text: "We've been coming here for years. The Quattro Formaggi is our family favorite — the honey drizzle takes it to another level.",
    rating: 5,
    highlight: 'Quattro Formaggi',
    accent: 'gold',
  },
  {
    name: 'Michael T.',
    role: 'First-Time Visitor',
    text: 'Finally, authentic Italian pizza in the city. The Bufalina with buffalo mozzarella is pure perfection. Highly recommend!',
    rating: 5,
    highlight: 'Bufalina',
    accent: 'olive',
  },
];

const accentMap = {
  red: {
    bg: 'bg-am-red',
    text: 'text-am-red',
    ring: 'ring-am-red/10',
    tagBg: 'bg-am-red/8',
    gradient: 'from-am-red/6 to-transparent',
  },
  coral: {
    bg: 'bg-coral-cta',
    text: 'text-coral-cta',
    ring: 'ring-coral-cta/10',
    tagBg: 'bg-coral-cta/8',
    gradient: 'from-coral-cta/6 to-transparent',
  },
  gold: {
    bg: 'bg-golden-crust',
    text: 'text-golden-crust',
    ring: 'ring-golden-crust/15',
    tagBg: 'bg-golden-crust/10',
    gradient: 'from-golden-crust/8 to-transparent',
  },
  olive: {
    bg: 'bg-olive-grove',
    text: 'text-olive-grove',
    ring: 'ring-olive-grove/10',
    tagBg: 'bg-olive-grove/8',
    gradient: 'from-olive-grove/6 to-transparent',
  },
} as const;

const Star = ({ filled = true }: { filled?: boolean }) => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth="1.5"
    className="shrink-0"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const headings = headingRef.current
        ? gsap.utils.toArray<HTMLElement>('.test-heading', headingRef.current)
        : [];
      if (headings.length) {
        gsap.fromTo(
          headings,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
            },
          }
        );
      }

      if (statsRef.current) {
        const statItems = gsap.utils.toArray<HTMLElement>(
          '.stat-item',
          statsRef.current
        );
        gsap.fromTo(
          statItems,
          { opacity: 0, y: 20, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            stagger: 0.08,
            ease: 'back.out(1.4)',
            scrollTrigger: {
              trigger: statsRef.current,
              start: 'top 88%',
            },
          }
        );
      }

      const cards = gridRef.current
        ? gsap.utils.toArray<HTMLElement>('.testimonial-card', gridRef.current)
        : [];

      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            delay: i * 0.08,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
            },
          }
        );

        gsap.to(card, {
          y: '+=5',
          duration: 3.5 + i * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.3,
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-surface-canvas dark:bg-dark-canvas"
    >
      {/* Background decorations */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-60 top-0 -z-10 h-[600px] w-[600px] rounded-full bg-am-red/[0.03] blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-60 bottom-0 -z-10 h-[600px] w-[600px] rounded-full bg-golden-crust/[0.05] blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.025]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #651c32 0.5px, transparent 0)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="page-container section-padding">
        {/* HEADER */}
        <div
          ref={headingRef}
          className="mb-14 flex flex-col items-center text-center md:mb-18 lg:mb-24"
        >
          <div className="test-heading mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-am-red/40 sm:w-12" />
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.25em] text-am-red sm:text-xs">
              Testimonials
            </span>
            <span className="h-px w-8 bg-am-red/40 sm:w-12" />
          </div>

          <h2 className="test-heading max-w-2xl font-display text-[clamp(2rem,5.5vw,3.5rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-am-red-dark lg:max-w-3xl lg:text-[clamp(2.75rem,4.5vw,4.25rem)]">
            What Our{' '}
            <span className="relative inline-block">
              Guests
              <span
                aria-hidden
                className="absolute -bottom-0.5 left-0 h-[4px] w-full rounded-full bg-golden-crust/30 sm:-bottom-1 sm:h-[5px] md:h-[6px]"
              />
            </span>{' '}
            Say<span className="text-golden-crust">.</span>
          </h2>

          <p className="test-heading mt-5 max-w-md font-sans text-sm leading-relaxed text-olive-grove/70 sm:mt-6 sm:max-w-lg sm:text-base md:max-w-xl md:text-lg dark:text-text-on-dark/70">
            Real stories from real food lovers who&apos;ve made AM Pizza a part
            of their tradition.
          </p>

          {/* Summary stats */}
          <div
            ref={statsRef}
            className="mt-10 inline-flex flex-wrap items-center justify-center gap-x-6 gap-y-4 rounded-2xl border border-am-red/8 bg-bone-white/70 px-5 py-4 shadow-sm backdrop-blur-sm sm:gap-x-8 sm:rounded-full sm:px-8 sm:py-4 md:mt-12 md:gap-x-10 md:px-10 md:py-5 dark:border-white/5 dark:bg-dark-surface/50"
          >
            <div className="stat-item flex items-center gap-2.5 sm:gap-3">
              <div className="flex items-center gap-0.5 text-golden-crust">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} />
                ))}
              </div>
              <div className="text-left">
                <div className="font-display text-lg font-bold leading-none text-am-red-dark sm:text-xl">
                  4.9
                </div>
                <div className="font-sans text-[9px] uppercase tracking-[0.18em] text-olive-grove/55 sm:text-[10px] dark:text-text-muted">
                  Avg rating
                </div>
              </div>
            </div>

            <div
              aria-hidden
              className="hidden h-7 w-px bg-am-red/10 sm:block"
            />

            <div className="stat-item text-left">
              <div className="font-display text-lg font-bold leading-none text-am-red-dark sm:text-xl">
                2,300<span className="text-golden-crust">+</span>
              </div>
              <div className="font-sans text-[9px] uppercase tracking-[0.18em] text-olive-grove/55 sm:text-[10px] dark:text-text-muted">
                Happy guests
              </div>
            </div>

            <div
              aria-hidden
              className="hidden h-7 w-px bg-am-red/10 sm:block"
            />

            <div className="stat-item text-left">
              <div className="font-display text-lg font-bold leading-none text-am-red-dark sm:text-xl">
                98<span className="text-golden-crust">%</span>
              </div>
              <div className="font-sans text-[9px] uppercase tracking-[0.18em] text-olive-grove/55 sm:text-[10px] dark:text-text-muted">
                Would return
              </div>
            </div>
          </div>
        </div>

        {/* CARDS GRID */}
        <div
          ref={gridRef}
          className="mx-auto grid max-w-6xl gap-5 sm:gap-6 md:grid-cols-2 lg:gap-7 xl:gap-8"
        >
          {testimonials.map((t, i) => {
            const colors = accentMap[t.accent];
            const initials = t.name
              .split(' ')
              .map((s) => s[0])
              .join('');

            return (
              <article
                key={i}
                className={`testimonial-card group relative flex flex-col rounded-2xl bg-bone-white ring-1 ${colors.ring} p-6 shadow-[0_2px_16px_-4px_rgba(101,28,50,0.08)] transition-all duration-500 ease-out hover:-translate-y-0.5 hover:shadow-[0_12px_40px_-8px_rgba(101,28,50,0.15)] sm:rounded-3xl sm:p-8 md:p-8 lg:p-9 dark:bg-dark-elevated dark:shadow-black/15 dark:hover:shadow-black/30`}
              >
                {/* Subtle gradient accent at top */}
                <div
                  aria-hidden
                  className={`pointer-events-none absolute inset-x-0 top-0 h-32 rounded-t-2xl bg-gradient-to-b ${colors.gradient} opacity-60 sm:rounded-t-3xl`}
                />

                {/* Top row: rating + highlight tag */}
                <div className="relative z-10 mb-5 flex items-center justify-between gap-3 sm:mb-6">
                  <div className="flex items-center gap-0.5 text-golden-crust">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} />
                    ))}
                  </div>
                  <span
                    className={`shrink-0 rounded-full ${colors.tagBg} px-3 py-1 font-sans text-[9px] font-bold uppercase tracking-[0.15em] ${colors.text} sm:text-[10px]`}
                  >
                    {t.highlight}
                  </span>
                </div>

                {/* Quote text */}
                <blockquote className="relative z-10 flex-1">
                  {/* Opening quote mark */}
                  <span
                    aria-hidden
                    className={`mb-2 block font-display text-4xl leading-none ${colors.text} opacity-25 sm:text-5xl`}
                  >
                    &ldquo;
                  </span>
                  <p className="-mt-4 font-body text-base leading-[1.7] text-olive-grove/85 sm:-mt-5 sm:text-lg sm:leading-[1.7] dark:text-text-on-dark/85 lg:text-[1.2rem]">
                    {t.text}
                  </p>
                </blockquote>

                {/* Author */}
                <footer className="relative z-10 mt-6 flex items-center gap-3.5 border-t border-am-red/[0.06] pt-5 sm:mt-8 sm:gap-4 sm:pt-6 dark:border-white/[0.06]">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${colors.bg} font-display text-xs font-bold uppercase tracking-wider text-bone-white shadow-sm sm:h-11 sm:w-11 sm:text-sm mr-12`}
                  >
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-sm font-bold uppercase tracking-[0.08em] text-am-red-dark">
                      {t.name}
                    </p>
                    <p className="truncate font-sans text-[10px] uppercase tracking-[0.15em] text-olive-grove/50 sm:text-[11px] dark:text-text-muted">
                      {t.role}
                    </p>
                  </div>
                  {/* Verified badge */}
                  <div
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-am-red/8 text-am-red sm:h-7 sm:w-7"
                    title="Verified guest"
                  >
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
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                </footer>
              </article>
            );
          })}
        </div>

        {/* Footer CTA */}
        <div className="mt-14 flex flex-col items-center gap-5 text-center sm:mt-16 md:mt-20 lg:mt-24">
          <p className="font-sans text-[10px] uppercase tracking-[0.25em] text-olive-grove/50 sm:text-xs dark:text-text-muted">
            Join thousands of happy guests
          </p>
          <a
            href="#menu"
            className="group inline-flex items-center gap-2.5 rounded-full bg-am-red px-12 py-3 font-sans text-xs font-semibold uppercase tracking-[0.12em] text-bone-white shadow-lg shadow-am-red/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-am-red-dark hover:shadow-xl hover:shadow-am-red/30 active:translate-y-0 active:scale-[0.98] sm:px-8 sm:py-3.5 sm:text-sm"
          >
            Book Your Table
            <svg
              width="14"
              height="14"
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
        </div>
      </div>
    </section>
  );
}