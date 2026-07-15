'use client';

import { ShoppingCart, Search, User, Zap } from 'lucide-react';
import React from 'react';
import { useLanguage } from '@/lib/i18n';
import { useCartCount } from '@/lib/useDB';
import { LanguageSwitcher } from './LanguageSwitcher';

interface HeaderProps {
  onCartClick: () => void;
}

export function Header({ onCartClick }: HeaderProps) {
  const { t } = useLanguage();
  const cartCount = useCartCount();

  return (
    <header className="bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Left: Logo */}
          <div className="flex items-center gap-1 sm:gap-2">
            <Zap className="text-yellow-400 w-6 h-6 sm:w-7 sm:h-7" />
            <h1 className="text-lg sm:text-xl font-black text-white hidden sm:block">GameStore</h1>
            <h1 className="text-base font-black text-white sm:hidden">GS</h1>
          </div>

          {/* Center: Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-4 lg:mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder={t.header.searchPlaceholder}
                className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <Search
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 w-4 h-4"
              />
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-1 sm:gap-2">
            <LanguageSwitcher />
            <button
              onClick={onCartClick}
              className="relative p-1.5 sm:p-2 text-slate-300 hover:text-white transition-colors hover:bg-slate-800 rounded-lg"
            >
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </button>
            <button className="p-1.5 sm:p-2 text-slate-300 hover:text-white transition-colors hover:bg-slate-800 rounded-lg">
              <User className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
