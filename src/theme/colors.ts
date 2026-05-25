export const colors = {
  primary: '#FF6B35',
  primaryLight: '#FF8F66',
  primaryDark: '#E85A24',
  accent: '#FFB347',
  accentSoft: '#FFF4E6',

  background: '#F4F6FB',
  backgroundAlt: '#EEF1F8',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',

  text: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#94A3B8',
  textOnPrimary: '#FFFFFF',

  border: '#E2E8F0',
  borderLight: '#F1F5F9',

  success: '#10B981',
  successSoft: '#D1FAE5',
  error: '#EF4444',
  errorSoft: '#FEE2E2',

  gradientStart: '#FF6B35',
  gradientEnd: '#FF9F5A',
  dark: '#0F172A',
  darkSoft: '#1E293B',
  overlay: 'rgba(15, 23, 42, 0.06)',
};

export const gradients = {
  primary: [colors.gradientStart, colors.gradientEnd] as const,
  hero: ['#FF6B35', '#FF8E53', '#FFB347'] as const,
  dark: ['#1E293B', '#0F172A'] as const,
  success: ['#10B981', '#34D399'] as const,
};
