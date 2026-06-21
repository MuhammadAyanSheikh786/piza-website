'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const stats = [
  { value: '38', suffix: '+', label: 'Years of Tradition' },
  { value: '50k', suffix: '+', label: 'Pizzas Served' },
  { value: '100', suffix: '%', label: 'Fresh Ingredients' },
];

export default function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const storyEls = textRef.current
        ? gsap.utils.toArray<HTMLElement>('.story-el', textRef.current)
        : [];

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
        },
      });

      tl.fromTo(
        storyEls,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
        }
      )
        .fromTo(
          imageRef.current,
          { opacity: 0, scale: 0.94, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'power3.out' },
          '-=0.6'
        )
        .fromTo(
          badgeRef.current,
          { opacity: 0, scale: 0.5, rotation: -20 },
          {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.7,
            ease: 'back.out(1.7)',
          },
          '-=0.4'
        );

      // Continuous slow rotation on the badge ring
      gsap.to('.badge-ring-story', {
        rotation: 360,
        duration: 30,
        repeat: -1,
        ease: 'none',
        transformOrigin: '50% 50%',
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-surface-dark-statement"
    >
      {/* Background gradient sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-am-red-dark via-surface-dark-statement to-[#651c32]"
      />
      {/* Dot pattern */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #fef6ee 1px, transparent 0)',
          backgroundSize: '28px 28px',
        }}
      />
      {/* Top decorative blob */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-golden-crust/[0.08] blur-3xl"
      />

      <div className="page-container grid grid-cols-1 gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-16 lg:py-28 xl:py-32">
        {/* LEFT — Story */}
        <div className="flex items-center lg:col-span-6">
          <div ref={textRef} className="w-full max-w-xl">
            {/* Eyebrow */}
            <div className="story-el mb-5 flex items-center gap-3">
              <span className="h-px w-10 bg-coral-cta" />
              <span className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-coral-cta">
                Our Story
              </span>
            </div>

            {/* Heading */}
            <h2 className="story-el font-display text-[clamp(2.25rem,5.5vw,3.75rem)] font-bold uppercase leading-[1.02] tracking-[-0.025em] text-bone-white lg:text-[clamp(2.75rem,4.8vw,4.25rem)]">
              Four Decades of
              <br />
              <span className="relative inline-block">
                Pizza Perfection
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-[6px] w-full rounded-full bg-limoncello-yellow/40 md:-bottom-2 md:h-2"
                />
              </span>
              <span className="text-limoncello-yellow">.</span>
            </h2>

            {/* Paragraphs */}
            <div className="story-el mt-8 space-y-5 md:mt-10">
              <p className="font-sans text-base leading-relaxed text-bone-white/85 md:text-lg">
                Founded in 1987 by{' '}
                <span className="font-semibold text-bone-white">
                  Nonna Maria Rossi
                </span>
                , AM Pizza began as a small family trattoria in the heart of
                Naples. Our secret? A generations-old dough recipe, the finest
                San Marzano tomatoes, and an unwavering commitment to quality.
              </p>
              <p className="font-sans text-base leading-relaxed text-bone-white/65 md:text-base">
                Today, we still hand-stretch every pizza, import our
                ingredients directly from Italy, and fire our wood-burning oven
                at exactly{' '}
                <span className="font-semibold text-coral-cta">425°C</span>.
                Every slice carries the warmth of Nonna Maria&apos;s kitchen.
              </p>
            </div>

            {/* Pull quote */}
            <blockquote className="story-el mt-8 border-l-2 border-limoncello-yellow/70 pl-5 md:mt-10 md:pl-6">
              <p className="font-body text-xl italic leading-snug text-bone-white/95 md:text-2xl">
                &ldquo;The secret ingredient is always love &mdash; and a little
                bit of fire.&rdquo;
              </p>
              <footer className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-coral-cta">
                &mdash; Nonna Maria Rossi, Founder
              </footer>
            </blockquote>

            {/* Stats */}
            <div className="story-el mt-10 flex flex-wrap items-center gap-x-2 gap-y-6 border-t border-bone-white/10 pt-8 md:mt-12 md:pt-10">
              {stats.map((s, i) => (
                <div key={s.label} className="flex items-center gap-2">
                  <div className="min-w-[88px] sm:min-w-[104px]">
                    <span className="font-display text-3xl font-bold text-limoncello-yellow md:text-4xl lg:text-[2.75rem]">
                      {s.value}
                      <span className="text-coral-cta">{s.suffix}</span>
                    </span>
                    <p className="mt-1 font-sans text-[11px] font-bold uppercase tracking-[0.15em] text-bone-white/60">
                      {s.label}
                    </p>
                  </div>
                  {i < stats.length - 1 && (
                    <span
                      aria-hidden
                      className="hidden h-10 w-px bg-bone-white/15 sm:inline-block"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — Visual */}
        <div className="relative lg:col-span-6">
          <div
            ref={imageRef}
            className="relative mx-auto max-w-xl lg:max-w-none"
          >
            {/* Backdrop frame */}
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[32px] bg-gradient-to-br from-coral-cta/20 via-limoncello-yellow/10 to-transparent sm:-inset-4"
            />
            <div
              aria-hidden
              className="absolute -inset-1.5 -z-10 rounded-[30px] border border-bone-white/10 sm:-inset-2"
            />

            {/* Image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-2xl shadow-charcoal/40 sm:aspect-[4/4.5] lg:aspect-[4/5]">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-[1.2s] ease-out hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
                }}
              />
              {/* Bottom gradient */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-surface-dark-statement/80 via-transparent to-transparent"
              />
              {/* Caption */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-bone-white md:bottom-7 md:left-7 md:right-7">
                <div>
                  <div className="font-display text-xs uppercase tracking-[0.2em] opacity-80">
                    Naples, Italy
                  </div>
                  <div className="font-body text-xl leading-tight md:text-2xl">
                    The original trattoria
                  </div>
                </div>
                <div className="rounded-full bg-bone-white/15 px-3 py-1 font-sans text-[11px] uppercase tracking-[0.15em] backdrop-blur">
                  1987
                </div>
              </div>
            </div>

            {/* Floating "Est. 1987" badge */}
            <div
              ref={badgeRef}
              className="absolute -left-4 -top-4 z-10 hidden h-28 w-28 sm:block md:-left-14 md:-top-8 md:h-42 md:w-42"
            >
              <div className="relative h-full w-full">
                <div className="absolute inset-0 rounded-full bg-limoncello-yellow shadow-xl shadow-charcoal/30" />
                <div className="badge-ring-story absolute inset-0">
                  <svg viewBox="0 0 100 100" className="h-full w-full">
                    <defs>
                      <path
                        id="storyBadgeCircle"
                        d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text className="fill-am-red-dark font-sans text-[9px] font-bold uppercase tracking-[0.25em]">
                      <textPath href="#storyBadgeCircle">
                        Family Owned · Since 1987 · Naples ·
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-am-red-dark">
                  <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em]">
                    Est.
                  </span>
                  <span className="font-display text-2xl font-bold leading-none">
                    1987
                  </span>
                </div>
              </div>
            </div>

            {/* Floating signature card */}
            <div className="absolute -bottom-5 -right-2 z-10 hidden items-center gap-3 rounded-2xl bg-bone-white/95 dark:bg-dark-elevated/95 px-4 py-3 shadow-xl shadow-charcoal/30 backdrop-blur sm:flex md:-bottom-6 md:-right-6 md:px-5 md:py-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-am-red text-bone-white">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2l3 7h7l-5.5 4.5L18 21l-6-4-6 4 1.5-7.5L2 9h7l3-7z" />
                </svg>
              </div>
              <div>
                <div className="font-display text-xs font-bold uppercase tracking-[0.15em] text-am-red-dark">
                  Award Winning
                </div>
                <div className="font-sans text-[11px] text-olive-grove/70 dark:text-text-muted">
                  Best Pizza Naples · 2023
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom hairline */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bone-white/15 to-transparent"
      />
    </section>
  );
}
