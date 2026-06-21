'use client';

import { useState, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { pizzas } from '@/lib/data';
import ProductCard from './ProductCard';
import CategoryFilter from './CategoryFilter';

gsap.registerPlugin(useGSAP);

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);

  const filteredPizzas =
    activeCategory === 'all'
      ? pizzas
      : pizzas.filter((p) => p.category === activeCategory);

  useGSAP(
    () => {
      const headings = headingRef.current
        ? gsap.utils.toArray('.menu-heading', headingRef.current)
        : [];
      if (headings.length) {
        gsap.fromTo(
          headings,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: headingRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative overflow-hidden bg-surface-canvas dark:bg-dark-canvas"
    >
      <div className="page-container section-padding">
        <div ref={headingRef} className="mb-12 md:mb-16">
          <span className="menu-heading mb-3 block font-sans text-sm font-bold uppercase tracking-[0.15em] text-am-red">
            Our Menu
          </span>
          <h2 className="menu-heading font-display text-[clamp(2rem,6vw,3.5rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-am-red-dark">
            Crafted with
            <br />
            Passion
          </h2>
        </div>

        <div className="mb-10">
          <CategoryFilter
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:gap-8">
          {filteredPizzas.map((pizza, index) => (
            <ProductCard
              key={pizza.id}
              pizza={pizza}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
