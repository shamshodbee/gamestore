'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { GameTheme, getGameTheme } from './gameThemes';

interface ThemeContextType {
  selectedGame: string;
  currentTheme: GameTheme;
  setSelectedGame: (gameId: string) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [selectedGame, setSelectedGame] = useState('pubg');
  const [mounted, setMounted] = useState(false);

  const currentTheme = getGameTheme(selectedGame);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Apply theme variables to document
    const root = document.documentElement;
    root.style.setProperty('--primary-color', currentTheme.primaryColor);
    root.style.setProperty('--secondary-color', currentTheme.secondaryColor);
    root.style.setProperty('--accent-color', currentTheme.accentColor);
    root.style.setProperty('--glow-color', currentTheme.glowColor);
    root.style.setProperty('--hero-gradient', currentTheme.heroGradient);
  }, [currentTheme, mounted]);

  return (
    <ThemeContext.Provider value={{ selectedGame, currentTheme, setSelectedGame }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
