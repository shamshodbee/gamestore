'use client';

import { useTheme } from '@/lib/ThemeContext';
import { gameList } from '@/lib/gameThemes';
import { useLanguage } from '@/lib/i18n';
import React from 'react';

export function Navigation() {
  const { selectedGame, setSelectedGame } = useTheme();
  const { t } = useLanguage();

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-black gradient-text">GAME STORE</h1>
          </div>

          {/* Game Tabs */}
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto max-w-md sm:max-w-full">
            {gameList.map((game) => (
              <button
                key={game.id}
                onClick={() => setSelectedGame(game.id)}
                className="px-2 sm:px-4 py-2 rounded-lg font-bold text-xs sm:text-sm whitespace-nowrap transition-all duration-300 relative"
                style={{
                  color:
                    selectedGame === game.id
                      ? 'white'
                      : 'rgba(255, 255, 255, 0.6)',
                  backgroundColor:
                    selectedGame === game.id
                      ? 'var(--accent-color)'
                      : 'transparent',
                  border:
                    selectedGame === game.id
                      ? `2px solid var(--accent-color)`
                      : '1px solid rgba(255, 255, 255, 0.1)',
                }}
              >
                <span className="hidden sm:inline">{game.name}</span>
                <span className="sm:hidden">{game.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button className="px-4 py-2 text-slate-300 hover:text-white transition-colors text-sm font-medium">
              {t.nav.profile}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
