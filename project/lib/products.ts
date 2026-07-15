export interface Product {
  id: string;
  game: string;
  packageName: string;
  amount: number;
  bonus?: number;
  originalPrice: number;
  discountedPrice: number;
  discountPercentage?: number;
  image: string;
  description: string;
}

export const products: Product[] = [
  // PUBG Mobile - UC Packages
  {
    id: 'pubg-uc-60',
    game: 'pubg',
    packageName: '60 UC',
    amount: 60,
    bonus: 0,
    originalPrice: 0.99,
    discountedPrice: 0.99,
    image: '/products/pubg-60uc.png',
    description: 'Perfect starter pack for your PUBG journey',
  },
  {
    id: 'pubg-uc-300',
    game: 'pubg',
    packageName: '300 UC',
    amount: 300,
    bonus: 30,
    originalPrice: 4.99,
    discountedPrice: 3.99,
    discountPercentage: 20,
    image: '/products/pubg-300uc.png',
    description: 'Unlock premium cosmetics and battle passes',
  },
  {
    id: 'pubg-uc-1800',
    game: 'pubg',
    packageName: '1800 UC',
    amount: 1800,
    bonus: 300,
    originalPrice: 24.99,
    discountedPrice: 19.99,
    discountPercentage: 20,
    image: '/products/pubg-1800uc.png',
    description: 'Best value for serious players',
  },
  {
    id: 'pubg-uc-3000',
    game: 'pubg',
    packageName: '3000 UC',
    amount: 3000,
    bonus: 600,
    originalPrice: 39.99,
    discountedPrice: 32.99,
    discountPercentage: 17,
    image: '/products/pubg-3000uc.png',
    description: 'Ultimate gaming package',
  },

  // FC Mobile - Points
  {
    id: 'fc-points-100',
    game: 'fc',
    packageName: '100 Points',
    amount: 100,
    bonus: 10,
    originalPrice: 1.99,
    discountedPrice: 1.49,
    discountPercentage: 25,
    image: '/products/fc-100pts.png',
    description: 'Start your football journey',
  },
  {
    id: 'fc-points-500',
    game: 'fc',
    packageName: '500 Points',
    amount: 500,
    bonus: 100,
    originalPrice: 8.99,
    discountedPrice: 6.99,
    discountPercentage: 22,
    image: '/products/fc-500pts.png',
    description: 'Build your ultimate team',
  },
  {
    id: 'fc-points-1200',
    game: 'fc',
    packageName: '1200 Points',
    amount: 1200,
    bonus: 300,
    originalPrice: 19.99,
    discountedPrice: 14.99,
    discountPercentage: 25,
    image: '/products/fc-1200pts.png',
    description: 'Dominate the field with premium players',
  },

  // CS2 - Cases & Keys
  {
    id: 'cs2-case-1',
    game: 'cs2',
    packageName: 'Operation Key',
    amount: 1,
    bonus: 0,
    originalPrice: 1.79,
    discountedPrice: 1.79,
    image: '/products/cs2-key.png',
    description: 'Unlock case contents',
  },
  {
    id: 'cs2-case-10',
    game: 'cs2',
    packageName: '10 Operation Keys',
    amount: 10,
    bonus: 2,
    originalPrice: 17.99,
    discountedPrice: 13.99,
    discountPercentage: 22,
    image: '/products/cs2-keys10.png',
    description: 'Unlock multiple cases',
  },
  {
    id: 'cs2-case-50',
    game: 'cs2',
    packageName: '50 Operation Keys',
    amount: 50,
    bonus: 15,
    originalPrice: 89.99,
    discountedPrice: 69.99,
    discountPercentage: 22,
    image: '/products/cs2-keys50.png',
    description: 'Premium collection bundle',
  },

  // Valorant - VP
  {
    id: 'valorant-vp-475',
    game: 'valorant',
    packageName: '475 VP',
    amount: 475,
    bonus: 0,
    originalPrice: 4.99,
    discountedPrice: 4.99,
    image: '/products/valorant-475vp.png',
    description: 'Essential starter value',
  },
  {
    id: 'valorant-vp-1000',
    game: 'valorant',
    packageName: '1000 VP',
    amount: 1000,
    bonus: 0,
    originalPrice: 9.99,
    discountedPrice: 8.99,
    discountPercentage: 10,
    image: '/products/valorant-1000vp.png',
    description: 'Unlock multiple skin bundles',
  },
  {
    id: 'valorant-vp-5350',
    game: 'valorant',
    packageName: '5350 VP',
    amount: 5350,
    bonus: 1000,
    originalPrice: 49.99,
    discountedPrice: 39.99,
    discountPercentage: 20,
    image: '/products/valorant-5350vp.png',
    description: 'Pro player collection access',
  },

  // Mobile Legends - Diamonds
  {
    id: 'ml-diamonds-42',
    game: 'mobileLegends',
    packageName: '42 Diamonds',
    amount: 42,
    bonus: 4,
    originalPrice: 0.99,
    discountedPrice: 0.99,
    image: '/products/ml-42d.png',
    description: 'Quick starter pack',
  },
  {
    id: 'ml-diamonds-248',
    game: 'mobileLegends',
    packageName: '248 Diamonds',
    amount: 248,
    bonus: 28,
    originalPrice: 4.99,
    discountedPrice: 3.99,
    discountPercentage: 20,
    image: '/products/ml-248d.png',
    description: 'Purchase heroes and skins',
  },
  {
    id: 'ml-diamonds-1442',
    game: 'mobileLegends',
    packageName: '1442 Diamonds',
    amount: 1442,
    bonus: 200,
    originalPrice: 24.99,
    discountedPrice: 18.99,
    discountPercentage: 24,
    image: '/products/ml-1442d.png',
    description: 'Ultimate legend collection',
  },
];

export const getProductsByGame = (gameId: string): Product[] => {
  return products.filter(p => p.game === gameId);
};

export const getFeaturedProducts = (): Product[] => {
  return products.filter(p => p.discountPercentage && p.discountPercentage > 15).slice(0, 6);
};
