export interface GameTheme {
  id: string;
  name: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  gradientBg: string;
  glowColor: string;
  heroGradient: string;
}

export const gameThemes: Record<string, GameTheme> = {
  pubg: {
    id: 'pubg',
    name: 'PUBG Mobile',
    primaryColor: '#2d5016',
    secondaryColor: '#1a3a0a',
    accentColor: '#ff6b35',
    gradientBg: 'linear-gradient(135deg, #1a3a0a 0%, #2d5016 50%, #1a3a0a 100%)',
    glowColor: 'rgba(255, 107, 53, 0.5)',
    heroGradient: 'linear-gradient(135deg, #ff6b35 0%, #2d5016 100%)',
  },
  fc: {
    id: 'fc',
    name: 'FC Mobile',
    primaryColor: '#0eff0e',
    secondaryColor: '#1a4d1a',
    accentColor: '#00ff00',
    gradientBg: 'linear-gradient(135deg, #1a4d1a 0%, #0a2d0a 50%, #1a4d1a 100%)',
    glowColor: 'rgba(14, 255, 14, 0.5)',
    heroGradient: 'linear-gradient(135deg, #0eff0e 0%, #1a4d1a 100%)',
  },
  cs2: {
    id: 'cs2',
    name: 'CS2',
    primaryColor: '#333333',
    secondaryColor: '#1a1a1a',
    accentColor: '#ff6600',
    gradientBg: 'linear-gradient(135deg, #1a1a1a 0%, #333333 50%, #1a1a1a 100%)',
    glowColor: 'rgba(255, 102, 0, 0.5)',
    heroGradient: 'linear-gradient(135deg, #ff6600 0%, #333333 100%)',
  },
  valorant: {
    id: 'valorant',
    name: 'Valorant',
    primaryColor: '#0f1419',
    secondaryColor: '#0a0e27',
    accentColor: '#ffed4d',
    gradientBg: 'linear-gradient(135deg, #0a0e27 0%, #0f1419 50%, #0a0e27 100%)',
    glowColor: 'rgba(255, 237, 77, 0.5)',
    heroGradient: 'linear-gradient(135deg, #ffed4d 0%, #0f1419 100%)',
  },
  mobileLegends: {
    id: 'mobileLegends',
    name: 'Mobile Legends',
    primaryColor: '#0a0e27',
    secondaryColor: '#050810',
    accentColor: '#ff7f50',
    gradientBg: 'linear-gradient(135deg, #050810 0%, #0a0e27 50%, #050810 100%)',
    glowColor: 'rgba(255, 127, 80, 0.5)',
    heroGradient: 'linear-gradient(135deg, #ff7f50 0%, #0a0e27 100%)',
  },
};

export const getGameTheme = (gameId: string): GameTheme => {
  return gameThemes[gameId] || gameThemes.pubg;
};

export const gameList = Object.values(gameThemes).map(theme => ({
  id: theme.id,
  name: theme.name,
}));
