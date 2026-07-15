'use client';

import React, { useMemo, useState } from 'react';
import { useTheme } from '@/lib/ThemeContext';
import { useLanguage } from '@/lib/i18n';
import { getCustomPricing, computeCustomPrice } from '@/lib/customPricing';
import { addToCart } from '@/lib/store';
import { Sparkles, ShoppingCart, Check } from 'lucide-react';

export function CustomAmountCard() {
  const { selectedGame, currentTheme } = useTheme();
  const { t } = useLanguage();
  const cfg = getCustomPricing(selectedGame);

  const [value, setValue] = useState<string>(String(cfg.min));
  const [justAdded, setJustAdded] = useState(false);
  const [error, setError] = useState(false);

  const amount = Number(value);
  const isValid = Number.isFinite(amount) && amount >= cfg.min && amount <= cfg.max;
  const price = useMemo(
    () => (isValid ? computeCustomPrice(selectedGame, amount) : 0),
    [selectedGame, amount, isValid]
  );

  const handleAdd = () => {
    if (!isValid) {
      setError(true);
      return;
    }
    setError(false);
    addToCart({
      type: 'custom',
      game: selectedGame,
      label: `${amount} ${cfg.unit} (${t.custom.title})`,
      amount,
      unit: cfg.unit,
      price,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div
      className="gaming-card p-5 sm:p-6 mt-6"
      style={{ borderColor: `var(--accent-color)`, opacity: 0.95 }}
    >
      <div className="flex items-center gap-2 mb-1">
        <Sparkles size={20} style={{ color: currentTheme.accentColor }} />
        <h3 className="text-lg font-black text-white">{t.custom.title}</h3>
      </div>
      <p className="text-xs text-slate-400 mb-4">{t.custom.subtitle}</p>

      <div className="flex flex-col sm:flex-row gap-4 sm:items-end">
        <div className="flex-1">
          <label className="block text-xs text-slate-400 mb-1">
            {t.custom.inputLabel} ({t.custom.min}: {cfg.min}, {t.custom.max}: {cfg.max} {cfg.unit})
          </label>
          <input
            type="number"
            min={cfg.min}
            max={cfg.max}
            step={cfg.step}
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError(false);
            }}
            className="w-full px-4 py-2 rounded-lg bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 text-sm border"
            style={{
              borderColor: error ? '#ef4444' : 'rgba(148,163,184,0.2)',
            }}
          />
          {error && (
            <p className="text-xs text-red-400 mt-1">{t.custom.invalid}</p>
          )}
        </div>

        <div className="sm:w-40">
          <span className="block text-xs text-slate-400 mb-1">{t.custom.price}</span>
          <div
            className="text-2xl font-black"
            style={{ color: currentTheme.accentColor }}
          >
            ${isValid ? price.toFixed(2) : '--'}
          </div>
        </div>

        <button
          onClick={handleAdd}
          className="px-5 py-2.5 rounded-lg font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 text-white whitespace-nowrap"
          style={{
            backgroundColor: justAdded ? '#16a34a' : currentTheme.accentColor,
            boxShadow: `0 0 16px ${currentTheme.glowColor}`,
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
              {t.custom.add}
            </>
          )}
        </button>
      </div>
    </div>
  );
}
