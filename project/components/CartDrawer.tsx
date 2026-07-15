'use client';

import React from 'react';
import { X, Trash2, ShoppingBag, Gift } from 'lucide-react';
import { useLanguage } from '@/lib/i18n';
import { useCart, useCartTotal } from '@/lib/useDB';
import { removeFromCart, clearCart } from '@/lib/store';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { t } = useLanguage();
  const cart = useCart();
  const total = useCartTotal();

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-slate-950 border-l border-slate-800 z-50 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="text-white" size={20} />
            <h2 className="text-lg font-black text-white">{t.cart.title}</h2>
          </div>
          <button
            onClick={onClose}
            aria-label={t.cart.close}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 gap-2">
              <ShoppingBag size={40} className="opacity-30" />
              <p>{t.cart.empty}</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item.cartItemId}
                className="flex items-start justify-between gap-3 p-3 rounded-lg bg-slate-900 border border-slate-800"
              >
                <div className="flex items-start gap-2 min-w-0">
                  {item.type === 'wheel_prize' && (
                    <Gift size={16} className="text-yellow-400 mt-0.5 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{item.label}</p>
                    <p className="text-xs text-slate-500 uppercase">{item.game}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-sm font-bold text-white">
                    {item.type === 'wheel_prize' ? t.cart.freePrize : `$${item.price.toFixed(2)}`}
                  </span>
                  <button
                    onClick={() => removeFromCart(item.cartItemId)}
                    aria-label={t.cart.remove}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-slate-800 rounded transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-4 border-t border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-white">
              <span className="text-sm text-slate-400">{t.cart.total}</span>
              <span className="text-xl font-black">${total.toFixed(2)}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => clearCart()}
                className="px-4 py-2.5 rounded-lg font-semibold text-sm text-slate-300 bg-slate-800 hover:bg-slate-700 transition-colors"
              >
                {t.cart.clear}
              </button>
              <button
                onClick={onCheckout}
                className="flex-1 px-4 py-2.5 rounded-lg font-bold text-sm text-white transition-all"
                style={{ backgroundColor: 'var(--accent-color)' }}
              >
                {t.cart.checkout}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
