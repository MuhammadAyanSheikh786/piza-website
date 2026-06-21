'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Pizza } from '@/lib/types';
import { useCart } from '@/lib/cart-context';
import { pizzas, menuPizzaImages } from '@/lib/data';

gsap.registerPlugin(useGSAP);

interface ProductCardProps {
  pizza: Pizza;
  index: number;
}

export default function ProductCard({ pizza, index }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  const imageUrl =
    menuPizzaImages[pizzas.findIndex((p) => p.id === pizza.id)] ||
    menuPizzaImages[0];

  useGSAP(
    () => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: cardRef.current,
            start: 'top 90%',
          },
        }
      );
    },
    { scope: cardRef }
  );

  return (
    <div
      ref={cardRef}
      className="group relative flex flex-col overflow-hidden rounded-[16px] bg-bone-white transition-all duration-500 hover:shadow-xl hover:shadow-am-red/5 dark:bg-dark-elevated"
    >
      {pizza.tags?.includes('bestseller') && (
        <div className="absolute right-3 top-3 z-10 -rotate-3 rounded-md bg-limoncello-yellow px-3 py-1 shadow-md">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.05em] text-am-red-dark">
            Bestseller
          </span>
        </div>
      )}
      {pizza.tags?.includes('spicy') && (
        <div className="absolute right-3 top-3 z-10 -rotate-3 rounded-md bg-coral-cta px-3 py-1 shadow-md">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.05em] text-bone-white">
            Spicy
          </span>
        </div>
      )}
      {pizza.tags?.includes('vegan') && (
        <div className="absolute right-3 top-3 z-10 -rotate-3 rounded-md bg-olive-grove px-3 py-1 shadow-md">
          <span className="font-sans text-[11px] font-bold uppercase tracking-[0.05em] text-bone-white">
            Vegan
          </span>
        </div>
      )}

      <div className="aspect-square overflow-hidden">
        <div
          className="h-full w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
          style={{ backgroundImage: `url(${imageUrl})` }}
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-body text-xl font-bold leading-tight text-am-red-dark">
            {pizza.name}
          </h3>
          <span className="mt-0.5 shrink-0 rounded-full bg-am-red/10 px-3 py-1 font-sans text-sm font-bold text-am-red">
            ${pizza.price}
          </span>
        </div>

        <p className="font-sans text-sm leading-relaxed text-olive-grove/70 dark:text-text-on-dark/70">
          {pizza.description}
        </p>

        {pizza.category && (
          <span className="mt-1 self-start rounded-full bg-dusty-rose/50 px-3 py-0.5 font-sans text-[10px] font-bold uppercase tracking-[0.08em] text-am-red-dark/70 dark:bg-dark-border/50">
            {pizza.category === 'classic'
              ? 'Classic'
              : pizza.category === 'specialita'
                ? 'Specialità'
                : 'Vegetarian'}
          </span>
        )}

        <button
          onClick={() => addItem(pizza)}
          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-full bg-am-red px-5 py-3 font-sans text-sm font-bold uppercase tracking-[0.08em] text-bone-white shadow-md transition-all duration-300 hover:bg-am-red-dark hover:shadow-lg active:scale-[0.97]"
        >
          Add to Cart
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
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
        </button>
      </div>
    </div>
  );
}
