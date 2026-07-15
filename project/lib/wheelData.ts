export interface WheelPrize {
  id: string;
  label: string;
  amount: number;
  unit: string;
  /** Relative weight used for the random draw - higher = more likely. */
  weight: number;
  color: string;
}

// Each game gets its own independent set of prizes, in its own currency.
export const wheelPrizes: Record<string, WheelPrize[]> = {
  pubg: [
    { id: 'p1', label: '10 UC', amount: 10, unit: 'UC', weight: 30, color: '#334155' },
    { id: 'p2', label: '30 UC', amount: 30, unit: 'UC', weight: 25, color: '#ff6b35' },
    { id: 'p3', label: '60 UC', amount: 60, unit: 'UC', weight: 18, color: '#334155' },
    { id: 'p4', label: '100 UC', amount: 100, unit: 'UC', weight: 12, color: '#ff6b35' },
    { id: 'p5', label: '300 UC', amount: 300, unit: 'UC', weight: 6, color: '#334155' },
    { id: 'p6', label: '600 UC', amount: 600, unit: 'UC', weight: 1, color: '#ff6b35' },
  ],
  fc: [
    { id: 'f1', label: '20 Points', amount: 20, unit: 'Points', weight: 30, color: '#134d13' },
    { id: 'f2', label: '50 Points', amount: 50, unit: 'Points', weight: 25, color: '#0eff0e' },
    { id: 'f3', label: '100 Points', amount: 100, unit: 'Points', weight: 18, color: '#134d13' },
    { id: 'f4', label: '250 Points', amount: 250, unit: 'Points', weight: 12, color: '#0eff0e' },
    { id: 'f5', label: '500 Points', amount: 500, unit: 'Points', weight: 6, color: '#134d13' },
    { id: 'f6', label: '1200 Points', amount: 1200, unit: 'Points', weight: 1, color: '#0eff0e' },
  ],
  cs2: [
    { id: 'c1', label: '1 Key', amount: 1, unit: 'Key', weight: 30, color: '#262626' },
    { id: 'c2', label: '2 Keys', amount: 2, unit: 'Keys', weight: 25, color: '#ff6600' },
    { id: 'c3', label: '3 Keys', amount: 3, unit: 'Keys', weight: 18, color: '#262626' },
    { id: 'c4', label: '5 Keys', amount: 5, unit: 'Keys', weight: 12, color: '#ff6600' },
    { id: 'c5', label: '10 Keys', amount: 10, unit: 'Keys', weight: 6, color: '#262626' },
    { id: 'c6', label: '25 Keys', amount: 25, unit: 'Keys', weight: 1, color: '#ff6600' },
  ],
  valorant: [
    { id: 'v1', label: '50 VP', amount: 50, unit: 'VP', weight: 30, color: '#0a0e27' },
    { id: 'v2', label: '125 VP', amount: 125, unit: 'VP', weight: 25, color: '#ffed4d' },
    { id: 'v3', label: '250 VP', amount: 250, unit: 'VP', weight: 18, color: '#0a0e27' },
    { id: 'v4', label: '475 VP', amount: 475, unit: 'VP', weight: 12, color: '#ffed4d' },
    { id: 'v5', label: '1000 VP', amount: 1000, unit: 'VP', weight: 6, color: '#0a0e27' },
    { id: 'v6', label: '2000 VP', amount: 2000, unit: 'VP', weight: 1, color: '#ffed4d' },
  ],
  mobileLegends: [
    { id: 'm1', label: '10 Diamonds', amount: 10, unit: 'Diamonds', weight: 30, color: '#080c1f' },
    { id: 'm2', label: '20 Diamonds', amount: 20, unit: 'Diamonds', weight: 25, color: '#ff7f50' },
    { id: 'm3', label: '42 Diamonds', amount: 42, unit: 'Diamonds', weight: 18, color: '#080c1f' },
    { id: 'm4', label: '100 Diamonds', amount: 100, unit: 'Diamonds', weight: 12, color: '#ff7f50' },
    { id: 'm5', label: '248 Diamonds', amount: 248, unit: 'Diamonds', weight: 6, color: '#080c1f' },
    { id: 'm6', label: '500 Diamonds', amount: 500, unit: 'Diamonds', weight: 1, color: '#ff7f50' },
  ],
};

export function getWheelPrizes(game: string): WheelPrize[] {
  return wheelPrizes[game] || wheelPrizes.pubg;
}

/** Weighted random pick from a game's prize list. */
export function pickWeightedPrize(game: string): { prize: WheelPrize; index: number } {
  const prizes = getWheelPrizes(game);
  const totalWeight = prizes.reduce((sum, p) => sum + p.weight, 0);
  let roll = Math.random() * totalWeight;
  for (let i = 0; i < prizes.length; i++) {
    roll -= prizes[i].weight;
    if (roll <= 0) {
      return { prize: prizes[i], index: i };
    }
  }
  return { prize: prizes[prizes.length - 1], index: prizes.length - 1 };
}
