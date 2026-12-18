export type ColorThemeId = 'gold-navy' | 'teal-cobalt' | 'americana-crimson';

export interface ColorThemeOption {
  id: ColorThemeId;
  label: {
    en: string;
    es: string;
  };
  swatches: [string, string, string];
}

export const COLOR_THEMES: ColorThemeOption[] = [
  {
    id: 'gold-navy',
    label: {
      en: 'Gold & Navy',
      es: 'Oro y Azul',
    },
    swatches: ['#0F2136', '#F59E0B', '#E04F26'],
  },
  {
    id: 'teal-cobalt',
    label: {
      en: 'Teal & Cobalt',
      es: 'Turquesa y Cobalto',
    },
    swatches: ['#0D253F', '#14B8A6', '#0284C7'],
  },
  {
    id: 'americana-crimson',
    label: {
      en: 'Crimson & Navy',
      es: 'Rojo y Azul',
    },
    swatches: ['#13223D', '#E63946', '#F59E0B'],
  },
];
