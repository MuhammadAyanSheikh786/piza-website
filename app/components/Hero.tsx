'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ratingRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const titleLines = titleRef.current
      ? gsap.utils.toArray<HTMLElement>('.line', titleRef.current)
      : [];
    const ctaBtns = ctaRef.current
      ? gsap.utils.toArray<HTMLElement>('.hero-btn', ctaRef.current)
      : [];
    const metaItems = metaRef.current
      ? gsap.utils.toArray<HTMLElement>('.meta-item', metaRef.current)
      : [];

    tl.fromTo(
      eyebrowRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, delay: 0.2 }
    )
      .fromTo(
        titleLines,
        { y: 90, opacity: 0, rotateX: -20 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.9, stagger: 0.12 },
        '-=0.2'
      )
      .fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        '-=0.4'
      )
      .fromTo(
        ctaBtns,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 },
        '-=0.2'
      )
      .fromTo(
        metaItems,
        { y: 15, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 },
        '-=0.3'
      )
      .fromTo(
        imageRef.current,
        { scale: 0.9, opacity: 0, y: 40 },
        { scale: 1, opacity: 1, y: 0, duration: 1.1 },
        '-=1.2'
      )
      .fromTo(
        [badgeRef.current, ratingRef.current],
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'back.out(1.7)' },
        '-=0.5'
      );

    // Continuous subtle float on the badge
    gsap.to(badgeRef.current, {
      y: -10,
      rotation: 5,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });

    // Slow rotate for the badge ring
    gsap.to('.badge-ring', {
      rotation: 360,
      duration: 25,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%',
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-surface-canvas dark:bg-dark-canvas"
    >
      {/* Decorative background layers */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #651c32 1px, transparent 0)',
          backgroundSize: '32px 32px',
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-32 -z-10 h-[480px] w-[480px] rounded-full bg-am-red/10 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-32 -z-10 h-[420px] w-[420px] rounded-full bg-golden-crust/20 blur-3xl"
      />

      <div className="page-container grid grid-cols-1 gap-12 pb-20 pt-28 md:pb-28 md:pt-32 lg:grid-cols-12 lg:gap-12 lg:pb-36 lg:pt-18 xl:gap-16">
        {/* LEFT — Content */}
        <div className="flex flex-col gap-7 lg:col-span-6 lg:gap-9 xl:col-span-6">
          {/* Eyebrow / pill */}
          <div ref={eyebrowRef} className="flex items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-am-red/20 bg-bone-white/60 px-4 py-1.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-am-red backdrop-blur dark:bg-dark-surface/60">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-am-red opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-am-red" />
              </span>
              Now Open · Wood-Fired Daily
            </span>
          </div>

          {/* Headline */}
          <h1
            ref={titleRef}
            className="font-display font-bold uppercase leading-[0.95] tracking-[-0.025em] text-am-red"
            style={{ perspective: '800px' }}
          >
            <span className="line block text-[clamp(2.75rem,9vw,4.5rem)] lg:text-[clamp(3.5rem,5.8vw,5.75rem)]">
              Authentic
            </span>
            <span className="line block text-[clamp(2.75rem,9vw,4.5rem)] lg:text-[clamp(3.5rem,5.8vw,5.75rem)]">
              Italian
            </span>
            <span className="line block bg-gradient-to-r from-am-red-dark via-am-red to-coral-cta bg-clip-text text-[clamp(2.75rem,9vw,4.5rem)] text-transparent lg:text-[clamp(3.5rem,5.8vw,5.75rem)]">
              Pizza<span className="text-golden-crust">.</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="max-w-xl text-balance font-sans text-base leading-relaxed text-olive-grove/85 md:text-lg dark:text-text-on-dark/85"
          >
            Hand-crafted in our wood-fired oven using the finest imported Italian
            ingredients. Every pizza tells a story of{' '}
            <span className="font-semibold text-olive-grove dark:text-text-on-dark">tradition</span>,{' '}
            <span className="font-semibold text-olive-grove dark:text-text-on-dark">passion</span>, and
            exceptional taste.
          </p>

          {/* CTAs */}
          <div ref={ctaRef} className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#menu"
              className="hero-btn group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-am-red px-7 py-3.5 font-sans text-sm font-semibold uppercase tracking-[0.1em] text-bone-white shadow-lg shadow-am-red/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-am-red-dark hover:shadow-xl hover:shadow-am-red/40 active:translate-y-0 active:scale-[0.98]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <span className="relative">Explore Menu</span>
              <svg
                className="relative transition-transform duration-300 group-hover:translate-x-1"
                width="14"
                height="14"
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

            <a
              href="#story"
              className="hero-btn group inline-flex items-center gap-2 rounded-full border-2 border-am-red/25 bg-bone-white/40 px-7 py-3.5 font-sans text-sm font-semibold uppercase tracking-[0.1em] text-am-red backdrop-blur dark:bg-dark-surface/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-am-red hover:bg-am-red/5 active:translate-y-0 active:scale-[0.98]"
            >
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
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
              Our Story
            </a>
          </div>

          {/* Meta strip */}
          <div
            ref={metaRef}
            className="mt-2 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-am-red/10 pt-6"
          >
            <div className="meta-item">
              <div className="font-display text-2xl font-bold text-am-red">
                25<span className="text-golden-crust">+</span>
              </div>
              <div className="font-sans text-xs uppercase tracking-[0.15em] text-olive-grove/70 dark:text-text-on-dark/70">
                Years of craft
              </div>
            </div>
            <div className="meta-item h-10 w-px bg-am-red/15" />
            <div className="meta-item">
              <div className="font-display text-2xl font-bold text-am-red">
                100<span className="text-golden-crust">%</span>
              </div>
              <div className="font-sans text-xs uppercase tracking-[0.15em] text-olive-grove/70 dark:text-text-on-dark/70">
                Imported DOP
              </div>
            </div>
            <div className="meta-item h-10 w-px bg-am-red/15" />
            <div className="meta-item">
              <div className="font-display text-2xl font-bold text-am-red">
                90<span className="text-golden-crust">s</span>
              </div>
              <div className="font-sans text-xs uppercase tracking-[0.15em] text-olive-grove/70 dark:text-text-on-dark/70">
                In the oven
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT — Visual */}
        <div ref={imageRef} className="relative lg:col-span-6">
          <div className="relative mx-auto max-w-xl lg:max-w-none">
            {/* Backdrop frame */}
            <div
              aria-hidden
              className="absolute -inset-3 -z-10 rounded-[32px] bg-gradient-to-br from-am-red/15 via-coral-cta/10 to-golden-crust/20 sm:-inset-4"
            />
            <div
              aria-hidden
              className="absolute -inset-1.5 -z-10 rounded-[30px] border border-am-red/15 sm:-inset-2"
            />

            {/* Main image */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-2xl shadow-am-red/20 sm:aspect-[4/4.2] lg:aspect-[4/4.5]">
              <div
                className="h-full w-full bg-cover bg-center transition-transform duration-[1.2s] ease-out hover:scale-105"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&h=1100&fit=crop')",
                }}
              />
              {/* Image overlay gradient */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-charcoal/40 via-transparent to-transparent"
              />
              {/* Corner caption */}
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-3 text-bone-white">
                <div>
                  <div className="font-display text-xs uppercase tracking-[0.2em] opacity-80">
                    Signature
                  </div>
                  <div className="font-body text-xl leading-tight md:text-2xl">
                    Margherita D.O.P.
                  </div>
                </div>
                <div className="rounded-full bg-bone-white/15 px-3 py-1 font-sans text-xs uppercase tracking-[0.15em] backdrop-blur dark:bg-dark-surface/15 mb-12">
                  RS. 1400
                </div>
              </div>
            </div>

            {/* Floating circular badge */}
            <div
              ref={badgeRef}
              className="absolute -left-4 -top-4 z-10 hidden h-28 w-28 sm:block md:-left-20 md:-top-10 md:h-[120px] md:w-[120px]"
            >
              <div className="relative h-full w-full">
                <div className="absolute inset-0 rounded-full bg-am-red shadow-xl shadow-am-red/30" />
                <div className="badge-ring absolute inset-0">
                  <svg viewBox="0 0 100 100" className="h-full w-full">
                    <defs>
                      <path
                        id="badgeCircle"
                        d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                      />
                    </defs>
                    <text className="fill-bone-white font-sans text-[9px] font-bold uppercase tracking-[0.25em]">
                      <textPath href="#badgeCircle">
                        Wood Fired · Since 1999 · Hand Made ·
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-bone-white"
                  >
                    <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Floating rating card */}
            <div
              ref={ratingRef}
              className="absolute -bottom-5 -right-2 z-10 flex items-center gap-3 rounded-2xl bg-bone-white/95 px-4 py-3 shadow-xl shadow-am-red/15 backdrop-blur dark:bg-dark-elevated/95 md:-bottom-6 md:-right-6 md:px-[25px] md:py-[10px]"
            >
              <div className="flex -space-x-2">
                {['#c4282b', '#d4a04a', '#3e4938'].map((c, i) => (
                  <div
                    key={i}
                    className="h-8 w-8 rounded-full border-2 border-bone-white"
                    style={{ background: c }}
                  />
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-golden-crust">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      width="12"
                      height="12"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z" />
                    </svg>
                  ))}
                </div>
                <div className="font-sans text-xs font-semibold text-olive-grove dark:text-text-on-dark">
                  4.9 · 2,300+ reviews
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-am-red/60 md:flex">
        <span className="font-sans text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <div className="h-10 w-px overflow-hidden bg-am-red/15">
          <div className="h-1/2 w-full animate-[scrollLine_1.8s_ease-in-out_infinite] bg-am-red" />
        </div>
      </div>

      {/* Bottom divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dusty-rose/60 dark:via-dark-border/60 to-transparent" />

      <style jsx>{`
        @keyframes scrollLine {
          0% {
            transform: translateY(-100%);
          }
          100% {
            transform: translateY(200%);
          }
        }
      `}</style>
    </section>
  );
}
