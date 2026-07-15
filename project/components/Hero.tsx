'use client';

import { useTheme } from '@/lib/ThemeContext';
import { useLanguage } from '@/lib/i18n';
import React from 'react';

export function Hero() {
  const { currentTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <div
      className="relative h-48 sm:h-64 overflow-hidden rounded-xl mx-3 sm:mx-6 lg:mx-8 my-4 sm:my-6"
      style={{
        background: currentTheme.gradientBg,
      }}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-grid-pattern" />
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4 sm:px-6">
        <h2 className="text-2xl sm:text-5xl font-black text-white mb-2 sm:mb-4 line-clamp-2">
          {currentTheme.name}
        </h2>
        <p className="text-sm sm:text-lg text-white/80 mb-3 sm:mb-6 max-w-2xl line-clamp-2">
          {t.hero.subtitle}
        </p>
        <button
          className="px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-bold text-white transition-all duration-300 hover:scale-105 text-sm sm:text-base"
          style={{
            backgroundColor: currentTheme.accentColor,
            boxShadow: `0 0 20px ${currentTheme.glowColor}`,
          }}
        >
          {t.hero.shopNow}
        </button>
      </div>

      {/* Accent glows */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{
          backgroundColor: currentTheme.accentColor,
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-3xl opacity-20 pointer-events-none"
        style={{
          backgroundColor: currentTheme.accentColor,
        }}
      />
    </div>
  );
}
