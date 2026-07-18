import { useMemo } from 'react';

const SEASONS = {
  spring: {
    primary: '#88D498',
    secondary: '#1A936F',
    accent: '#C6DABF',
    background: '#F3E9D2',
    text: '#114B5F',
  },
  summer: {
    primary: '#FF6B35',
    secondary: '#004E89',
    accent: '#F7C548',
    background: '#FFF8F0',
    text: '#1A1A2E',
  },
  autumn: {
    primary: '#D62828',
    secondary: '#003049',
    accent: '#F77F00',
    background: '#FDF0D5',
    text: '#2B2D42',
  },
  winter: {
    primary: '#5C80BC',
    secondary: '#1D2D44',
    accent: '#BEE9E8',
    background: '#F0F7F4',
    text: '#0D1B2A',
  },
};

export function useSeason() {
  return useMemo(() => {
    const month = new Date().getMonth(); // 0-11
    let season;

    if (month >= 2 && month <= 4) season = 'spring';
    else if (month >= 5 && month <= 7) season = 'summer';
    else if (month >= 8 && month <= 10) season = 'autumn';
    else season = 'winter';

    const colors = SEASONS[season];

    // Apply CSS variables to document root
    const root = document.documentElement;
    root.style.setProperty('--color-primary', colors.primary);
    root.style.setProperty('--color-secondary', colors.secondary);
    root.style.setProperty('--color-accent', colors.accent);
    root.style.setProperty('--color-background', colors.background);
    root.style.setProperty('--color-text', colors.text);

    return { season, colors, month };
  }, []);
}
