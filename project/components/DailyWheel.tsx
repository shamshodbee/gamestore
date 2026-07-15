'use client';

import { useTheme } from '@/lib/ThemeContext';
import { useLanguage } from '@/lib/i18n';
import { useSpinsAvailable, useHasPurchased } from '@/lib/useDB';
import { getWheelPrizes, pickWeightedPrize, WheelPrize } from '@/lib/wheelData';
import { consumeSpin, recordWheelWin, addToCart } from '@/lib/store';
import { Gift, Lock } from 'lucide-react';
import React, { useEffect, useState } from 'react';

const SPIN_DURATION_MS = 4000;
const FULL_SPINS = 6;

export function DailyWheel() {
  const { currentTheme, selectedGame } = useTheme();
  const { t } = useLanguage();
  const spinsAvailable = useSpinsAvailable(selectedGame);
  const hasPurchased = useHasPurchased(selectedGame);

  const prizes = getWheelPrizes(selectedGame);

  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonPrize, setWonPrize] = useState<WheelPrize | null>(null);
  const [addedToCartFlash, setAddedToCartFlash] = useState(false);

  // Reset the displayed result whenever the player switches games, since each
  // game's wheel is independent.
  useEffect(() => {
    setWonPrize(null);
    setIsSpinning(false);
    setAddedToCartFlash(false);
  }, [selectedGame]);

  const segmentSize = 360 / prizes.length;

  const handleSpin = () => {
    if (isSpinning) return;
    if (spinsAvailable <= 0) return;

    // Consume the spin credit up front so a double-click can't grant two spins.
    const granted = consumeSpin(selectedGame);
    if (!granted) return;

    // Decide the winner FIRST, then animate the wheel to land exactly there -
    // this guarantees the announced prize always matches where the pointer stops.
    const { prize, index } = pickWeightedPrize(selectedGame);

    // Target angle (measured clockwise from the top, where the pointer is) of
    // the middle of the winning segment, with a small random jitter so it
    // doesn't always stop dead-center.
    const jitter = (Math.random() - 0.5) * segmentSize * 0.6;
    const targetAngle = (index + 0.5) * segmentSize + jitter;

    // After rotating the SVG by R degrees clockwise, the segment now under the
    // fixed top pointer is the one whose un-rotated angle equals
    // (360 - R) mod 360. Solve for R so that segment is `targetAngle`.
    const requiredR = (360 - targetAngle + 360) % 360;
    const currentMod = ((rotation % 360) + 360) % 360;
    const delta = FULL_SPINS * 360 + ((requiredR - currentMod + 360) % 360);
    const newRotation = rotation + delta;

    setIsSpinning(true);
    setWonPrize(null);
    setAddedToCartFlash(false);
    setRotation(newRotation);

    setTimeout(() => {
      setIsSpinning(false);
      setWonPrize(prize);
      recordWheelWin(selectedGame, prize.label, prize.amount, prize.unit);
      addToCart({
        type: 'wheel_prize',
        game: selectedGame,
        label: `${prize.label} (${t.wheel.title})`,
        amount: prize.amount,
        unit: prize.unit,
        price: 0,
      });
      setAddedToCartFlash(true);
    }, SPIN_DURATION_MS);
  };

  const canSpin = hasPurchased && spinsAvailable > 0 && !isSpinning;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Wheel */}
        <div className="flex justify-center">
          <div className="relative w-64 h-64">
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full"
              style={{
                transform: `rotate(${rotation}deg)`,
                transition: isSpinning
                  ? `transform ${SPIN_DURATION_MS}ms cubic-bezier(0.17, 0.67, 0.12, 0.98)`
                  : 'none',
              }}
            >
              {prizes.map((prize, index) => {
                const angle = (index / prizes.length) * 360;
                const nextAngle = ((index + 1) / prizes.length) * 360;
                const rad1 = (angle * Math.PI) / 180;
                const rad2 = (nextAngle * Math.PI) / 180;
                const x1 = 100 + 100 * Math.cos(rad1 - Math.PI / 2);
                const y1 = 100 + 100 * Math.sin(rad1 - Math.PI / 2);
                const x2 = 100 + 100 * Math.cos(rad2 - Math.PI / 2);
                const y2 = 100 + 100 * Math.sin(rad2 - Math.PI / 2);

                return (
                  <g key={prize.id}>
                    <path
                      d={`M 100,100 L ${x1},${y1} A 100,100 0 0,1 ${x2},${y2} Z`}
                      fill={prize.color}
                      stroke="white"
                      strokeWidth="2"
                      opacity="0.85"
                    />
                    <text
                      x={100 + 70 * Math.cos((rad1 + rad2) / 2 - Math.PI / 2)}
                      y={100 + 70 * Math.sin((rad1 + rad2) / 2 - Math.PI / 2)}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="white"
                      fontSize="11"
                      fontWeight="bold"
                      pointerEvents="none"
                    >
                      {prize.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Center circle */}
            <div
              className="absolute inset-1/2 w-16 h-16 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center border-4 border-white pointer-events-none"
              style={{
                backgroundColor: currentTheme.primaryColor,
                borderColor: currentTheme.accentColor,
                boxShadow: `0 0 20px ${currentTheme.glowColor}`,
              }}
            >
              {canSpin ? (
                <Gift size={32} className="text-white" />
              ) : (
                <Lock size={28} className="text-white/60" />
              )}
            </div>

            {/* Pointer */}
            <div
              className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-8 border-r-8 border-t-12 border-l-transparent border-r-transparent pointer-events-none z-10"
              style={{
                borderTopColor: currentTheme.accentColor,
              }}
            />
          </div>
        </div>

        {/* Info & Button */}
        <div className="text-center lg:text-left">
          <h2 className="text-3xl font-black text-white mb-1">{t.wheel.title}</h2>
          <p className="text-xs font-bold uppercase tracking-wide mb-4" style={{ color: currentTheme.accentColor }}>
            {currentTheme.name}
          </p>
          <p className="text-slate-400 mb-6">{t.wheel.description}</p>

          {wonPrize && (
            <div
              className="p-4 rounded-lg mb-6"
              style={{
                backgroundColor: `${currentTheme.accentColor}20`,
                border: `2px solid ${currentTheme.accentColor}`,
              }}
            >
              <p className="text-sm text-slate-300 mb-1">{t.wheel.youWon}:</p>
              <p className="text-2xl font-black" style={{ color: currentTheme.accentColor }}>
                {wonPrize.label}
              </p>
              {addedToCartFlash && (
                <p className="text-xs text-green-400 mt-2 font-semibold">{t.wheel.addedToCart}</p>
              )}
            </div>
          )}

          {!hasPurchased && (
            <div className="p-4 rounded-lg mb-6 bg-slate-900 border border-slate-800">
              <p className="text-sm font-bold text-white mb-1">{t.wheel.noSpins}</p>
              <p className="text-xs text-slate-400">{t.wheel.noSpinsDesc}</p>
            </div>
          )}

          <button
            onClick={handleSpin}
            disabled={!canSpin}
            className="px-8 py-3 rounded-lg font-bold text-white text-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            style={{
              backgroundColor: currentTheme.accentColor,
              boxShadow: canSpin ? `0 0 20px ${currentTheme.glowColor}` : 'none',
            }}
          >
            {isSpinning ? t.wheel.spinning : t.wheel.spin}
          </button>

          <p className="text-xs text-slate-500 mt-4">
            {t.wheel.spinsAvailable}: <span className="font-bold text-slate-300">{spinsAvailable}</span>
            {' · '}
            {t.wheel.perDay}
          </p>
        </div>
      </div>
    </div>
  );
}
