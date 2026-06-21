'use client';

import { CartProvider } from '@/lib/cart-context';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustMarquee from './components/TrustMarquee';
import MenuSection from './components/MenuSection';
import BrandStory from './components/BrandStory';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';

export default function Home() {
  return (
    <CartProvider>
      <div className="flex min-h-dvh flex-col">
        <AnnouncementBar />
        <Header />
        <main className="flex-1">
          <Hero />
          <TrustMarquee />
          <MenuSection />
          <BrandStory />
          <Testimonials />
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}
