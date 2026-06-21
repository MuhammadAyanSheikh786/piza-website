'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

gsap.registerPlugin(useGSAP);

export default function AnnouncementBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo(
      barRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
    );
  }, []);

  return (
    <div
      ref={barRef}
      className="relative overflow-hidden bg-gradient-to-r from-am-red via-am-red-light to-am-red px-4 py-2.5 text-center"
    >
      <p className="text-caption font-sans font-medium uppercase tracking-[0.15em] text-bone-white">
        Free delivery on orders over $30 🍕
      </p>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(255,255,255,0.12),transparent_60%)]" />
    </div>
  );
}
