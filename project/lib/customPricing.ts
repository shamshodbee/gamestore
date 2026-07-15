export interface CustomPricingConfig {
  min: number;
  max: number;
  step: number;
  pricePerUnit: number;
  unit: string;
  minPrice: number;
}

// Price-per-unit is derived from each game's best-value preset package so the
// custom amount always feels consistent with the regular packages.
export const customPricing: Record<string, CustomPricingConfig> = {
  pubg: { min: 50, max: 10000, step: 10, pricePerUnit: 0.011, unit: 'UC', minPrice: 0.5 },
  fc: { min: 50, max: 5000, step: 10, pricePerUnit: 0.0125, unit: 'Points', minPrice: 0.5 },
  cs2: { min: 1, max: 200, step: 1, pricePerUnit: 1.4, unit: 'Keys', minPrice: 0.99 },
  valorant: { min: 50, max: 20000, step: 25, pricePerUnit: 0.00747, unit: 'VP', minPrice: 0.5 },
  mobileLegends: { min: 20, max: 10000, step: 10, pricePerUnit: 0.01317, unit: 'Diamonds', minPrice: 0.5 },
};

export function getCustomPricing(game: string): CustomPricingConfig {
  return customPricing[game] || customPricing.pubg;
}

export function computeCustomPrice(game: string, amount: number): number {
  const cfg = getCustomPricing(game);
  const raw = amount * cfg.pricePerUnit;
  return Math.max(cfg.minPrice, Math.round(raw * 100) / 100);
}
