export const colorPalette = {
  primary: {
    neonBlue: 'hsl(210 100% 50%)',
    neonBlueLight: 'hsl(210 100% 60%)',
    neonBlueDark: 'hsl(210 100% 40%)',
  },
  secondary: {
    royalPurple: 'hsl(265 85% 65%)',
    royalPurpleLight: 'hsl(265 85% 72%)',
    royalPurpleDark: 'hsl(265 85% 55%)',
  },
  accent: {
    electricCyan: 'hsl(185 95% 50%)',
    electricCyanLight: 'hsl(185 95% 60%)',
    electricCyanDark: 'hsl(185 95% 40%)',
  },
  success: {
    emerald: 'hsl(152 65% 45%)',
    emeraldLight: 'hsl(152 65% 55%)',
  },
  warning: {
    amber: 'hsl(38 92% 52%)',
    amberLight: 'hsl(38 92% 62%)',
  },
  danger: {
    red: 'hsl(0 72% 56%)',
    redLight: 'hsl(0 72% 66%)',
  },
  background: {
    darkNavy: 'hsl(230 35% 5%)',
    darkNavySecondary: 'hsl(230 30% 7%)',
  },
} as const;

export const typographyScale = {
  hero: 'clamp(2.5rem, 6vw, 5rem)',
  display: 'clamp(2rem, 4vw, 3.5rem)',
  title: 'clamp(1.5rem, 2.5vw, 2rem)',
  h4: '1.5rem',
  h5: '1.25rem',
  h6: '1.0625rem',
  bodyLg: '1.0625rem',
  body: '0.9375rem',
  bodySm: '0.875rem',
  caption: '0.8125rem',
  overline: '0.6875rem',
} as const;

export const spacingSystem = {
  xs: '0.5rem',
  sm: '1rem',
  md: '1.5rem',
  lg: '2rem',
  xl: '3rem',
  '2xl': '4rem',
  '3xl': '6rem',
} as const;

export const radiusScale = {
  sm: 'calc(var(--radius) - 8px)',
  md: 'calc(var(--radius) - 4px)',
  lg: 'var(--radius)',
  xl: 'var(--radius-xl)',
  '2xl': 'var(--radius-2xl)',
} as const;

export const motionTokens = {
  duration: {
    fast: '150ms',
    normal: '300ms',
    slow: '500ms',
  },
  easing: {
    premium: [0.16, 1, 0.3, 1] as const,
    spring: [0.34, 1.56, 0.64, 1] as const,
    smooth: [0.4, 0, 0.2, 1] as const,
  },
};

export const glassLayers = {
  subtle: 'glass-subtle',
  default: 'glass',
  strong: 'glass-strong',
} as const;

export const gradients = {
  primary: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
  secondary: 'linear-gradient(135deg, hsl(var(--secondary)), hsl(var(--primary)))',
  aurora: 'linear-gradient(135deg, hsl(var(--accent)), hsl(var(--primary)), hsl(var(--secondary)))',
  sunset: 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--chart-5)), hsl(var(--warning)))',
} as const;
