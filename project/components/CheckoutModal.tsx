'use client';

import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useCart, useCartTotal } from '@/lib/useDB';
import { checkout, Order } from '@/lib/store';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { t } = useLanguage();
  const cart = useCart();
  const total = useCartTotal();

  const [nickname, setNickname] = useState('');
  const [playerId, setPlayerId] = useState('');
  const [errors, setErrors] = useState<{ nickname?: boolean; playerId?: boolean }>({});
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);

  if (!open) return null;

  const handleClose = () => {
    setNickname('');
    setPlayerId('');
    setErrors({});
    setCompletedOrder(null);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { nickname?: boolean; playerId?: boolean } = {};
    if (!nickname.trim()) nextErrors.nickname = true;
    if (!playerId.trim()) nextErrors.playerId = true;
    setErrors(nextErrors);
    if (nextErrors.nickname || nextErrors.playerId) return;

    const order = checkout(nickname.trim(), playerId.trim());
    setCompletedOrder(order);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div onClick={handleClose} className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div className="relative w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl">
        <button
          onClick={handleClose}
          aria-label={t.checkout.close}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
        >
          <X size={18} />
        </button>

        {completedOrder ? (
          <div className="p-8 text-center">
            <CheckCircle2 size={56} className="mx-auto mb-4 text-green-400" />
            <h3 className="text-xl font-black text-white mb-2">{t.checkout.success}</h3>
            <p className="text-sm text-slate-400 mb-4">{t.checkout.successDesc}</p>
            <div className="bg-slate-900 border border-slate-800 rounded-lg p-3 mb-6">
              <p className="text-xs text-slate-500">{t.checkout.orderNumber}</p>
              <p className="text-sm font-mono font-bold text-white">{completedOrder.id}</p>
            </div>
            <button
              onClick={handleClose}
              className="w-full px-4 py-3 rounded-lg font-bold text-white"
              style={{ backgroundColor: 'var(--accent-color)' }}
            >
              {t.checkout.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            <h3 className="text-xl font-black text-white mb-1">{t.checkout.title}</h3>
            <p className="text-sm text-slate-400 mb-6">{t.checkout.subtitle}</p>

            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-xs text-slate-400 mb-1">
                  {t.checkout.nicknameLabel}
                </label>
                <input
                  type="text"
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  placeholder={t.checkout.nicknamePlaceholder}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm border"
                  style={{ borderColor: errors.nickname ? '#ef4444' : 'rgba(148,163,184,0.2)' }}
                />
                {errors.nickname && (
                  <p className="text-xs text-red-400 mt-1">{t.checkout.required}</p>
                )}
              </div>

              <div>
                <label className="block text-xs text-slate-400 mb-1">{t.checkout.idLabel}</label>
                <input
                  type="text"
                  value={playerId}
                  onChange={(e) => setPlayerId(e.target.value)}
                  placeholder={t.checkout.idPlaceholder}
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-800 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm border"
                  style={{ borderColor: errors.playerId ? '#ef4444' : 'rgba(148,163,184,0.2)' }}
                />
                {errors.playerId && (
                  <p className="text-xs text-red-400 mt-1">{t.checkout.required}</p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between text-white mb-4">
              <span className="text-sm text-slate-400">{t.cart.total}</span>
              <span className="text-xl font-black">${total.toFixed(2)}</span>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-4 py-2.5 rounded-lg font-semibold text-sm text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                {t.checkout.cancel}
              </button>
              <button
                type="submit"
                disabled={cart.length === 0}
                className="flex-1 px-4 py-2.5 rounded-lg font-bold text-sm text-white transition-all disabled:opacity-50"
                style={{ backgroundColor: 'var(--accent-color)' }}
              >
                {t.checkout.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
