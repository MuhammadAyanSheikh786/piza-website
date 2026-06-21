'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

gsap.registerPlugin(useGSAP);

const primaryItems = [
  'Wood-Fired Perfection',
  'Imported Italian Ingredients',
  'Hand-Stretched Dough',
  'Family Recipe Since 1987',
  '100% Fresh Mozzarella',
  'San Marzano Tomatoes',
];

const secondaryItems = [
  'Authentic Neapolitan Style',
  '00 Flour from Naples',
  'Slow Fermented 48 Hours',
  'Extra Virgin Olive Oil',
  'Fresh Basil Daily',
  'Stone Baked at 485°C',
];

// Star separator icon
const Star = ({ className = '' }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 2l2.39 4.84L20 8l-4 3.9.94 5.5L12 14.77 7.06 17.4 8 11.9 4 8l5.61-1.16L12 2z" />
  </svg>
);

type RowProps = {
  items: string[];
  reverse?: boolean;
  accent: 'coral' | 'gold';
  speed?: string;
};

function MarqueeRow({ items, reverse = false, accent, speed = '40s' }: RowProps) {
  // Duplicate enough times to ensure seamless loop on wide screens
  const loop = [...items, ...items, ...items, ...items];
  const dotColor = accent === 'coral' ? 'bg-coral-cta' : 'bg-golden-crust';
  const starColor =
    accent === 'coral' ? 'text-coral-cta/70' : 'text-golden-crust/70';

  return (
    <div
      className="marquee-row group relative flex w-full overflow-hidden"
      style={{ ['--marquee-duration' as string]: speed }}
    >
      <div
        className={`flex shrink-0 items-center gap-8 whitespace-nowrap px-4 md:gap-12 md:px-6 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {loop.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 md:gap-6"
          >
            <span className="inline-flex items-center gap-3">
              <span
                className={`inline-block h-1.5 w-1.5 rounded-full ${dotColor} shadow-[0_0_8px_currentColor]`}
              />
              <span className="font-display text-sm font-semibold uppercase tracking-[0.18em] text-bone-white md:text-base lg:text-lg">
                {item}
              </span>
            </span>
            <Star className={`h-3 w-3 ${starColor} md:h-3.5 md:w-3.5`} />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TrustMarquee() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Our promises"
      className="relative isolate overflow-hidden bg-surface-dark-statement py-5 md:py-7 lg:py-8"
    >
      {/* Decorative gradient sheen */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-am-red-dark via-am-red to-am-red-dark"
      />

      {/* Subtle dot pattern overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.08]"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, #fef6ee 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Top hairline */}
      <div
        aria-hidden
        className="absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-bone-white/30 to-transparent"
      />

      {/* Marquee rows */}
      <div className="relative flex flex-col gap-3 md:gap-[20px]">
        <MarqueeRow items={primaryItems} accent="coral" speed="45s" />
        <MarqueeRow
          items={secondaryItems}
          accent="gold"
          reverse
          speed="55s"
        />
      </div>

      {/* Bottom hairline */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-bone-white/30 to-transparent"
      />

      {/* Edge fade masks (left & right) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-am-red-dark to-transparent md:w-24 lg:w-32"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-am-red-dark to-transparent md:w-24 lg:w-32"
      />

      <style jsx>{`
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes marqueeScrollReverse {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }
        :global(.animate-marquee) {
          animation: marqueeScroll var(--marquee-duration, 40s) linear infinite;
          will-change: transform;
        }
        :global(.animate-marquee-reverse) {
          animation: marqueeScrollReverse var(--marquee-duration, 40s) linear
            infinite;
          will-change: transform;
        }
        :global(.marquee-row:hover .animate-marquee),
        :global(.marquee-row:hover .animate-marquee-reverse) {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          :global(.animate-marquee),
          :global(.animate-marquee-reverse) {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
