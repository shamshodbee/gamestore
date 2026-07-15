'use client';

import { Product } from '@/lib/products';
import { addToCart } from '@/lib/store';
import { useLanguage } from '@/lib/i18n';
import { ShoppingCart, Check } from 'lucide-react';
import React, { useState } from 'react';

interface ProductCardProps {
  product: Product;
}

const unitKeyByGame: Record<string, 'unit_pubg' | 'unit_fc' | 'unit_cs2' | 'unit_valorant' | 'unit_mobileLegends'> = {
  pubg: 'unit_pubg',
  fc: 'unit_fc',
  cs2: 'unit_cs2',
  valorant: 'unit_valorant',
  mobileLegends: 'unit_mobileLegends',
};

export function ProductCard({ product }: ProductCardProps) {
  const { t } = useLanguage();
  const [justAdded, setJustAdded] = useState(false);
  const unitKey = unitKeyByGame[product.game];
  const unitLabel = unitKey ? t.products[unitKey] : '';

  const handleAdd = () => {
    addToCart({
      type: 'package',
      game: product.game,
      label: product.packageName,
      amount: product.amount,
      unit: unitLabel,
      price: product.discountedPrice,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div
      className="gaming-card overflow-hidden group cursor-pointer transform transition-transform duration-300 hover:scale-105"
      style={{
        borderColor: `var(--accent-color)`,
        opacity: '0.9',
      }}
    >
      {/* Product Image */}
      <div className="relative w-full h-40 bg-gradient-to-br from-slate-800 to-slate-900 overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center text-sm font-mono text-slate-400">
          {product.packageName}
        </div>
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `var(--hero-gradient)`,
          }}
        />
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-sm font-bold text-white mb-1 line-clamp-2">
          {product.packageName}
        </h3>
        <p className="text-xs text-slate-400 mb-3">{product.description}</p>

        {/* Amount Info */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1">
            <span
              className="text-lg font-bold"
              style={{ color: `var(--accent-color)` }}
            >
              {product.amount}
            </span>
            <span className="text-xs text-slate-400">{unitLabel}</span>
          </div>
          {product.bonus && product.bonus > 0 && (
            <span className="text-xs font-bold text-green-400">
              +{product.bonus} {t.products.bonus}
            </span>
          )}
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2 mb-4">
          {product.discountedPrice < product.originalPrice && (
            <span className="text-xs line-through text-slate-500">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
          <span
            className="text-lg font-bold"
            style={{ color: `var(--accent-color)` }}
          >
            ${product.discountedPrice.toFixed(2)}
          </span>
          {product.discountPercentage && (
            <span className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded">
              -{product.discountPercentage}%
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAdd}
          className="w-full py-2 px-3 rounded font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 text-white"
          style={{
            backgroundColor: justAdded ? '#16a34a' : `var(--accent-color)`,
            opacity: 0.9,
            border: `1px solid var(--accent-color)`,
          }}
        >
          {justAdded ? (
            <>
              <Check size={16} />
              {t.products.added}
            </>
          ) : (
            <>
              <ShoppingCart size={16} />
              {t.products.addToCart}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
