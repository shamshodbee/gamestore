'use client';

import { useTheme } from '@/lib/ThemeContext';
import { useLanguage, Language } from '@/lib/i18n';
import React, { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';

interface Purchase {
  id: string;
  userName: string;
  item: string;
  time: string;
}

const PURCHASE_ITEMS_BY_LANG: Record<Language, string[]> = {
  uz: [
    'PUBG UC to\u2018plami',
    'FC Mobile ochkolari',
    'CS2 keys',
    'Valorant VP to\u2018plami',
    'Mobile Legends olmoslari',
    'Battle Pass',
    'Mavsumiy skin',
    'Premium to\u2018plam',
  ],
  ru: [
    'Набор PUBG UC',
    'Очки FC Mobile',
    'Ключ CS2',
    'Пакет Valorant VP',
    'Алмазы Mobile Legends',
    'Battle Pass',
    'Сезонный скин',
    'Премиум набор',
  ],
  en: [
    'PUBG UC Pack',
    'FC Mobile Points',
    'CS2 Case Key',
    'Valorant VP Bundle',
    'Mobile Legends Diamonds',
    'Battle Pass',
    'Seasonal Skin',
    'Premium Bundle',
  ],
};

const USERNAMES = [
  'Pro_Gamer_01',
  'ShadowNinja',
  'PhoenixRising',
  'LunaStrike',
  'TitanForce',
  'VortexGamer',
  'EchoKnight',
  'ZenithPlayer',
];

function generatePurchase(items: string[]): Purchase {
  return {
    id: Math.random().toString(36).substr(2, 9),
    userName: USERNAMES[Math.floor(Math.random() * USERNAMES.length)],
    item: items[Math.floor(Math.random() * items.length)],
    time: `${Math.floor(Math.random() * 60)}m`,
  };
}

export function RecentPurchases() {
  const { currentTheme } = useTheme();
  const { t, lang } = useLanguage();
  const [purchases, setPurchases] = useState<Purchase[]>([]);

  useEffect(() => {
    const items = PURCHASE_ITEMS_BY_LANG[lang];
    // Generate initial purchases
    setPurchases(Array.from({ length: 12 }, () => generatePurchase(items)));

    // Add new purchases periodically
    const interval = setInterval(() => {
      setPurchases((prev) => [generatePurchase(items), ...prev.slice(0, 11)]);
    }, 3000);

    return () => clearInterval(interval);
  }, [lang]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-3 mb-8">
        <TrendingUp size={32} style={{ color: currentTheme.accentColor }} />
        <div>
          <h2 className="text-3xl font-black text-white">{t.recent.title}</h2>
          <p className="text-slate-400">{t.recent.subtitle}</p>
        </div>
      </div>

      {/* Ticker */}
      <div
        className="rounded-xl overflow-hidden border border-slate-700 bg-slate-900/50"
        style={{
          borderColor: `${currentTheme.accentColor}40`,
        }}
      >
        <div className="p-4 space-y-2 max-h-96 overflow-y-auto">
          {purchases.map((purchase) => (
            <div
              key={purchase.id}
              className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors duration-200 animate-fade-in"
              style={{
                borderLeft: `3px solid ${currentTheme.accentColor}`,
              }}
            >
              <div className="flex-1">
                <p className="text-white font-semibold">{purchase.userName}</p>
                <p className="text-xs text-slate-400">{t.recent.purchased} {purchase.item}</p>
              </div>
              <div className="text-right">
                <div
                  className="text-xs font-bold px-2 py-1 rounded"
                  style={{
                    backgroundColor: `${currentTheme.accentColor}20`,
                    color: currentTheme.accentColor,
                  }}
                >
                  ✓ {t.recent.completed}
                </div>
                <p className="text-xs text-slate-500 mt-1">{purchase.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
