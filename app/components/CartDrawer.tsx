'use client';

import { useRef, useEffect } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useCart } from '@/lib/cart-context';

gsap.registerPlugin(useGSAP);

export default function CartDrawer() {
  const { items, removeItem, updateQuantity, totalPrice, isOpen, setIsOpen } =
    useCart();
  const drawerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (drawerRef.current && overlayRef.current) {
      if (isOpen) {
        gsap.to(overlayRef.current, {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
          pointerEvents: 'auto',
        });
        gsap.to(drawerRef.current, {
          x: '0%',
          duration: 0.4,
          ease: 'power3.out',
        });
      } else {
        gsap.to(overlayRef.current, {
          opacity: 0,
          duration: 0.3,
          ease: 'power2.in',
          pointerEvents: 'none',
        });
        gsap.to(drawerRef.current, {
          x: '100%',
          duration: 0.4,
          ease: 'power3.in',
        });
      }
    }
  }, [isOpen]);

  return (
    <>
      <div
        ref={overlayRef}
        onClick={() => setIsOpen(false)}
        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
        style={{ opacity: 0, pointerEvents: 'none' }}
      />

      <div
        ref={drawerRef}
        className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col bg-bone-white shadow-2xl dark:bg-dark-elevated"
        style={{ transform: 'translateX(100%)' }}
      >
        <div className="flex items-center justify-between border-b border-dusty-rose/50 px-6 py-5 dark:border-dark-border">
          <div>
            <h2 className="font-display text-xl font-bold uppercase tracking-[0.05em] text-am-red-dark">
              Your Cart
            </h2>
            <p className="font-sans text-xs text-olive-grove/60 dark:text-text-muted">
              {items.length} {items.length === 1 ? 'item' : 'items'}
            </p>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-dusty-rose/30"
            aria-label="Close cart"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-am-red-dark"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-dusty-rose/30 p-4">
                <svg
                  width="32"
                  height="32"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-am-red/50"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
              </div>
              <p className="font-sans text-base font-medium text-olive-grove/60 dark:text-text-muted">
                Your cart is empty
              </p>
              <p className="mt-1 font-sans text-sm text-olive-grove/40 dark:text-text-muted/40">
                Add some delicious pizzas!
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.pizza.id}
                  className="flex gap-4 rounded-[16px] bg-surface-canvas p-4 dark:bg-dark-surface"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full">
                    <div
                      className="h-full w-full bg-cover bg-center"
                      style={{
                        backgroundImage: `url(https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop)`,
                      }}
                    />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col justify-center">
                    <h3 className="font-body text-base font-bold text-am-red-dark">
                      {item.pizza.name}
                    </h3>
                    <p className="font-sans text-sm font-bold text-am-red">
                      ${item.pizza.price}
                    </p>
                    <div className="mt-2 flex items-center gap-3">
                      <div className="flex items-center rounded-full bg-bone-white dark:bg-dark-elevated">
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.pizza.id,
                              item.quantity - 1
                            )
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-full text-olive-grove transition-colors hover:bg-dusty-rose/50 dark:text-text-on-dark"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <path d="M5 12h14" />
                          </svg>
                        </button>
                        <span className="w-8 text-center font-sans text-sm font-bold text-am-red-dark">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(
                              item.pizza.id,
                              item.quantity + 1
                            )
                          }
                          className="flex h-7 w-7 items-center justify-center rounded-full text-olive-grove transition-colors hover:bg-dusty-rose/50 dark:text-text-on-dark"
                        >
                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                          >
                            <path d="M12 5v14" />
                            <path d="M5 12h14" />
                          </svg>
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.pizza.id)}
                        className="ml-auto font-sans text-xs font-bold uppercase tracking-[0.08em] text-coral-cta transition-colors hover:text-am-red"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-dusty-rose/50 px-6 py-5 dark:border-dark-border">
            <div className="mb-4 flex items-center justify-between">
              <span className="font-sans text-sm font-bold uppercase tracking-[0.08em] text-olive-grove dark:text-text-on-dark">
                Total
              </span>
              <span className="font-display text-2xl font-bold text-am-red-dark">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
            <a
              href="/checkout"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-am-red px-6 py-3.5 font-sans text-sm font-bold uppercase tracking-[0.08em] text-bone-white shadow-lg shadow-am-red/20 transition-all duration-300 hover:bg-am-red-dark active:scale-[0.97]"
            >
              Checkout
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
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>
          </div>
        )}
      </div>
    </>
  );
}
