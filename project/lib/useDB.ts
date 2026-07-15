'use client';

import { useSyncExternalStore } from 'react';
import { subscribe, getSnapshot } from './store';

/** Re-renders the calling component whenever the local "database" changes. */
export function useDB() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function useCart() {
  const snapshot = useDB();
  return snapshot.cart;
}

export function useCartCount() {
  const snapshot = useDB();
  return snapshot.cart.length;
}

export function useCartTotal() {
  const snapshot = useDB();
  return snapshot.cart.reduce((sum, i) => sum + i.price, 0);
}

export function useSpinsAvailable(game: string) {
  const snapshot = useDB();
  return snapshot.wheelSpins[game] || 0;
}

export function useHasPurchased(game: string) {
  const snapshot = useDB();
  return (snapshot.purchaseCount[game] || 0) > 0;
}
