'use client';

import { Header } from '@/components/Header';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { ProductGrid } from '@/components/ProductGrid';
import { DailyWheel } from '@/components/DailyWheel';
import { RecentPurchases } from '@/components/RecentPurchases';
import { CartDrawer } from '@/components/CartDrawer';
import { CheckoutModal } from '@/components/CheckoutModal';
import { useLanguage } from '@/lib/i18n';
import React, { useState } from 'react';

export default function Home() {
  const { t } = useLanguage();
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Header onCartClick={() => setCartOpen(true)} />
      <Navigation />
      <Hero />
      <ProductGrid />
      <section className="border-t border-slate-800 my-12" />
      <DailyWheel />
      <section className="border-t border-slate-800 my-12" />
      <RecentPurchases />
      <footer className="border-t border-slate-800 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <p className="text-slate-400 text-sm">
              © 2026 GameStore. {t.footer.rights}
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                {t.footer.terms}
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                {t.footer.privacy}
              </a>
              <a href="#" className="text-slate-400 hover:text-white text-sm transition-colors">
                {t.footer.support}
              </a>
            </div>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
    </main>
  );
}
