'use client';

// ---------------------------------------------------------------------------
// Lightweight persistent "database" for the storefront.
//
// Everything here is written so it can be swapped for a real backend later
// (e.g. Supabase / Postgres / a Next.js API route) without touching the UI:
// every function below is the *only* place that knows about localStorage.
// Replace the body of each function with a `fetch('/api/...')` call and the
// rest of the app keeps working unchanged.
// ---------------------------------------------------------------------------

export type ItemType = 'package' | 'custom' | 'wheel_prize';

export interface CartItem {
  cartItemId: string;
  type: ItemType;
  game: string;
  label: string;
  amount: number;
  unit: string;
  price: number;
  addedAt: number;
}

export interface Order {
  id: string;
  nickname: string;
  playerId: string;
  items: CartItem[];
  total: number;
  createdAt: number;
}

interface DBShape {
  cart: CartItem[];
  orders: Order[];
  purchaseCount: Record<string, number>;
  wheelSpins: Record<string, number>;
  wheelHistory: Array<{
    id: string;
    game: string;
    label: string;
    amount: number;
    unit: string;
    at: number;
  }>;
}

const STORAGE_KEY = 'gamestore_db_v1';

function emptyDB(): DBShape {
  return {
    cart: [],
    orders: [],
    purchaseCount: {},
    wheelSpins: {},
    wheelHistory: [],
  };
}

function isBrowser() {
  return typeof window !== 'undefined';
}

function load(): DBShape {
  if (!isBrowser()) return emptyDB();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyDB();
    const parsed = JSON.parse(raw);
    return { ...emptyDB(), ...parsed };
  } catch {
    return emptyDB();
  }
}

function persist(db: DBShape) {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  } catch {
    // storage full or unavailable - fail silently, app still works in-memory
  }
}

let db: DBShape = emptyDB();
let hydrated = false;
const listeners = new Set<() => void>();

function ensureHydrated() {
  if (!hydrated && isBrowser()) {
    db = load();
    hydrated = true;
  }
}

function notify() {
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): DBShape {
  ensureHydrated();
  return db;
}

function update(mutator: (draft: DBShape) => void) {
  ensureHydrated();
  const next: DBShape = JSON.parse(JSON.stringify(db));
  mutator(next);
  db = next;
  persist(db);
  notify();
}

function genId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

// --------------------------- Cart operations --------------------------------

export function addToCart(item: Omit<CartItem, 'cartItemId' | 'addedAt'>) {
  update((draft) => {
    draft.cart.push({
      ...item,
      cartItemId: genId(),
      addedAt: Date.now(),
    });
  });
}

export function removeFromCart(cartItemId: string) {
  update((draft) => {
    draft.cart = draft.cart.filter((i) => i.cartItemId !== cartItemId);
  });
}

export function clearCart() {
  update((draft) => {
    draft.cart = [];
  });
}

export function getCart(): CartItem[] {
  return getSnapshot().cart;
}

export function getCartTotal(): number {
  return getSnapshot().cart.reduce((sum, i) => sum + i.price, 0);
}

// -------------------------- Checkout / orders --------------------------------

export function checkout(nickname: string, playerId: string): Order {
  const order: Order = {
    id: genId().toUpperCase(),
    nickname,
    playerId,
    items: [],
    total: 0,
    createdAt: Date.now(),
  };

  update((draft) => {
    order.items = draft.cart;
    order.total = draft.cart.reduce((sum, i) => sum + i.price, 0);

    draft.orders.unshift(order);

    // Grant one wheel spin per distinct game that had a *paid* item in this
    // order (free wheel prizes claimed don't grant extra spins).
    const paidGames = new Set(
      draft.cart.filter((i) => i.type !== 'wheel_prize').map((i) => i.game)
    );
    paidGames.forEach((game) => {
      draft.purchaseCount[game] = (draft.purchaseCount[game] || 0) + 1;
      draft.wheelSpins[game] = (draft.wheelSpins[game] || 0) + 1;
    });

    draft.cart = [];
  });

  return order;
}

export function getOrders(): Order[] {
  return getSnapshot().orders;
}

// ----------------------------- Wheel spins ------------------------------------

export function getSpinsAvailable(game: string): number {
  return getSnapshot().wheelSpins[game] || 0;
}

export function hasPurchased(game: string): boolean {
  return (getSnapshot().purchaseCount[game] || 0) > 0;
}

/** Consume one spin credit for `game`. Returns false if none were available. */
export function consumeSpin(game: string): boolean {
  let ok = false;
  update((draft) => {
    const available = draft.wheelSpins[game] || 0;
    if (available > 0) {
      draft.wheelSpins[game] = available - 1;
      ok = true;
    }
  });
  return ok;
}

export function recordWheelWin(game: string, label: string, amount: number, unit: string) {
  update((draft) => {
    draft.wheelHistory.unshift({
      id: genId(),
      game,
      label,
      amount,
      unit,
      at: Date.now(),
    });
  });
}
