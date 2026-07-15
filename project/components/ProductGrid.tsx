'use client';

import { getProductsByGame } from '@/lib/products';
import { useTheme } from '@/lib/ThemeContext';
import { useLanguage } from '@/lib/i18n';
import { ProductCard } from './ProductCard';
import { CustomAmountCard } from './CustomAmountCard';
import React from 'react';

export function ProductGrid() {
  const { selectedGame } = useTheme();
  const { t } = useLanguage();
  const products = getProductsByGame(selectedGame);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-3xl font-black text-white mb-2">{t.products.title}</h2>
      <p className="text-slate-400 mb-8">{t.products.subtitle}</p>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-slate-400">{t.products.noProducts}</p>
        </div>
      )}

      <CustomAmountCard />
    </div>
  );
}
