'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { CartProvider, useCart } from '@/lib/cart-context';
import { CheckoutForm } from '@/lib/types';

gsap.registerPlugin(useGSAP);

function CheckoutFormContent() {
  const router = useRouter();
  const { items, totalPrice, clearCart } = useCart();
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState<CheckoutForm>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    zipCode: '',
    notes: '',
  });

  useGSAP(() => {
    const els = sectionRef.current ? gsap.utils.toArray('.checkout-el', sectionRef.current) : [];
    if (els.length) {
      gsap.fromTo(
        els,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' }
      );
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
  };

  if (submitted) {
    return (
      <section className="page-container flex min-h-[70dvh] items-center justify-center py-20">
        <div className="w-full max-w-lg text-center">
          <div className="mb-6 mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-am-red/10">
            <svg
              width="36"
              height="36"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#c4282b"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h1 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-am-red-dark">
            Thank You!
          </h1>
          <p className="mt-4 font-sans text-base leading-relaxed text-olive-grove/70 dark:text-text-on-dark/70">
            Your order has been placed successfully. We&apos;ll send a
            confirmation to <strong className="text-am-red">{formData.email}</strong>.
          </p>
          <div className="mt-4 rounded-[16px] bg-bone-white p-6 text-left shadow-sm dark:bg-dark-elevated dark:shadow-black/20">
            <p className="font-sans text-sm font-bold uppercase tracking-[0.08em] text-olive-grove/50 dark:text-text-muted/50">
              Order Summary
            </p>
            <p className="mt-2 font-sans text-sm text-olive-grove/70 dark:text-text-on-dark/70">
              Estimated delivery: 30-45 minutes
            </p>
            <p className="font-sans text-sm text-olive-grove/70 dark:text-text-on-dark/70">
              Delivery to: {formData.address}, {formData.city}
            </p>
          </div>
          <button
            onClick={() => router.push('/')}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-am-red px-8 py-3.5 font-sans text-sm font-bold uppercase tracking-[0.08em] text-bone-white shadow-lg shadow-am-red/20 transition-all duration-300 hover:bg-am-red-dark active:scale-[0.97]"
          >
            Back to Home
          </button>
        </div>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="page-container flex min-h-[70dvh] items-center justify-center py-20">
        <div className="w-full max-w-lg text-center">
          <div className="mb-4 mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-dusty-rose/30">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#c4282b"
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
          <h1 className="font-display text-2xl font-bold uppercase tracking-[0.05em] text-am-red-dark">
            Your cart is empty
          </h1>
          <p className="mt-3 font-sans text-sm text-olive-grove/60 dark:text-text-muted">
            Add some pizzas before checking out.
          </p>
          <button
            onClick={() => router.push('/')}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-am-red px-8 py-3.5 font-sans text-sm font-bold uppercase tracking-[0.08em] text-bone-white shadow-lg shadow-am-red/20 transition-all duration-300 hover:bg-am-red-dark active:scale-[0.97]"
          >
            Back to Menu
          </button>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="page-container py-12 md:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-5xl">
        <div className="checkout-el mb-10">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-2 font-sans text-sm font-bold uppercase tracking-[0.08em] text-am-red transition-colors hover:text-am-red-dark"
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
              <path d="m15 18-6-6 6-6" />
            </svg>
            Back to Menu
          </Link>
          <h1 className="font-display text-[clamp(2rem,5vw,3.5rem)] font-bold uppercase leading-[1.05] tracking-[-0.02em] text-am-red-dark">
            Checkout
          </h1>
        </div>

        <div className="grid gap-10 lg:grid-cols-5 lg:gap-16">
          <div className="checkout-el lg:col-span-3">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-[16px] bg-bone-white p-6 shadow-sm md:p-8 dark:bg-dark-elevated dark:shadow-black/20">
                <h2 className="mb-6 font-display text-lg font-bold uppercase tracking-[0.05em] text-am-red-dark">
                  Contact Information
                </h2>
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.08em] text-olive-grove/60 dark:text-text-muted"
                    >
                      First Name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      value={formData.firstName}
                      onChange={handleChange}
                      className="w-full rounded-full border-2 border-dusty-rose/50 bg-surface-canvas px-5 py-3 font-sans text-sm text-am-red-dark outline-none transition-all placeholder:text-olive-grove/30 focus:border-am-red dark:border-dark-border dark:bg-dark-surface dark:placeholder:text-text-muted/30"
                      placeholder="John"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.08em] text-olive-grove/60 dark:text-text-muted"
                    >
                      Last Name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      value={formData.lastName}
                      onChange={handleChange}
                      className="w-full rounded-full border-2 border-dusty-rose/50 bg-surface-canvas px-5 py-3 font-sans text-sm text-am-red-dark outline-none transition-all placeholder:text-olive-grove/30 focus:border-am-red dark:border-dark-border dark:bg-dark-surface dark:placeholder:text-text-muted/30"
                      placeholder="Doe"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.08em] text-olive-grove/60 dark:text-text-muted"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full rounded-full border-2 border-dusty-rose/50 bg-surface-canvas px-5 py-3 font-sans text-sm text-am-red-dark outline-none transition-all placeholder:text-olive-grove/30 focus:border-am-red dark:border-dark-border dark:bg-dark-surface dark:placeholder:text-text-muted/30"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.08em] text-olive-grove/60 dark:text-text-muted"
                    >
                      Phone
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full rounded-full border-2 border-dusty-rose/50 bg-surface-canvas px-5 py-3 font-sans text-sm text-am-red-dark outline-none transition-all placeholder:text-olive-grove/30 focus:border-am-red dark:border-dark-border dark:bg-dark-surface dark:placeholder:text-text-muted/30"
                      placeholder="(212) 555-0100"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-[16px] bg-bone-white p-6 shadow-sm md:p-8 dark:bg-dark-elevated dark:shadow-black/20">
                <h2 className="mb-6 font-display text-lg font-bold uppercase tracking-[0.05em] text-am-red-dark">
                  Delivery Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="address"
                      className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.08em] text-olive-grove/60 dark:text-text-muted"
                    >
                      Street Address
                    </label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      required
                      value={formData.address}
                      onChange={handleChange}
                      className="w-full rounded-full border-2 border-dusty-rose/50 bg-surface-canvas px-5 py-3 font-sans text-sm text-am-red-dark outline-none transition-all placeholder:text-olive-grove/30 focus:border-am-red dark:border-dark-border dark:bg-dark-surface dark:placeholder:text-text-muted/30"
                      placeholder="123 Mulberry Street"
                    />
                  </div>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="city"
                        className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.08em]                         text-olive-grove/60 dark:text-text-muted"
                      >
                        City
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        required
                        value={formData.city}
                        onChange={handleChange}
className="w-full rounded-full border-2 border-dusty-rose/50 bg-surface-canvas px-5 py-3 font-sans text-sm text-am-red-dark outline-none transition-all placeholder:text-olive-grove/30 focus:border-am-red dark:border-dark-border dark:bg-dark-surface dark:placeholder:text-text-muted/30"
                      placeholder="New York"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="zipCode"
                        className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.08em]                         text-olive-grove/60 dark:text-text-muted"
                      >
                        ZIP Code
                      </label>
                      <input
                        type="text"
                        id="zipCode"
                        name="zipCode"
                        required
                        value={formData.zipCode}
                        onChange={handleChange}
className="w-full rounded-full border-2 border-dusty-rose/50 bg-surface-canvas px-5 py-3 font-sans text-sm text-am-red-dark outline-none transition-all placeholder:text-olive-grove/30 focus:border-am-red dark:border-dark-border dark:bg-dark-surface dark:placeholder:text-text-muted/30"
                      placeholder="10013"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="notes"
                      className="mb-1.5 block font-sans text-xs font-bold uppercase tracking-[0.08em] text-olive-grove/60 dark:text-text-muted"
                    >
                      Order Notes (Optional)
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      value={formData.notes}
                      onChange={handleChange}
                      className="w-full rounded-[24px] border-2 border-dusty-rose/50 bg-surface-canvas px-5 py-3 font-sans text-sm text-am-red-dark outline-none transition-all placeholder:text-olive-grove/30 focus:border-am-red dark:border-dark-border dark:bg-dark-surface dark:placeholder:text-text-muted/30"
                      placeholder="Any special requests..."
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-am-red px-8 py-4 font-sans text-base font-bold uppercase tracking-[0.08em] text-bone-white shadow-lg shadow-am-red/20 transition-all duration-300 hover:bg-am-red-dark active:scale-[0.97]"
              >
                Place Order — ${totalPrice.toFixed(2)}
              </button>
            </form>
          </div>

          <div className="checkout-el lg:col-span-2">
            <div className="sticky top-24 rounded-[16px] bg-bone-white p-6 shadow-sm md:p-8 dark:bg-dark-elevated dark:shadow-black/20">
              <h2 className="mb-6 font-display text-lg font-bold uppercase tracking-[0.05em] text-am-red-dark">
                Order Summary
              </h2>
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.pizza.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-sans text-sm font-bold text-am-red-dark">
                        {item.pizza.name}
                      </p>
                      <p className="font-sans text-xs text-olive-grove/50 dark:text-text-muted/50">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="shrink-0 font-sans text-sm font-bold text-am-red">
                      ${(item.pizza.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 space-y-2 border-t border-dusty-rose/50 pt-4 dark:border-dark-border">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-sm text-olive-grove/60 dark:text-text-muted">
                    Subtotal
                  </span>
                  <span className="font-sans text-sm font-bold text-am-red-dark">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-sans text-sm text-olive-grove/60 dark:text-text-muted">
                    Delivery
                  </span>
                  <span className="rounded-full bg-sage-mist/30 px-3 py-0.5 font-sans text-xs font-bold uppercase tracking-[0.05em] text-olive-grove dark:text-text-on-dark">
                    Free
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-dusty-rose/50 pt-3 dark:border-dark-border">
                  <span className="font-sans text-base font-bold uppercase tracking-[0.05em] text-am-red-dark">
                    Total
                  </span>
                  <span className="font-display text-xl font-bold text-am-red">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function CheckoutPage() {
  return (
    <CartProvider>
      <div className="min-h-dvh bg-surface-canvas dark:bg-dark-canvas">
        <header className="border-b border-white/10 bg-surface-deep-accent">
          <div className="page-container flex h-16 items-center">
            <Link href="/" className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-bone-white md:text-3xl">
              AM Pizza
            </Link>
          </div>
        </header>
        <CheckoutFormContent />
      </div>
    </CartProvider>
  );
}
