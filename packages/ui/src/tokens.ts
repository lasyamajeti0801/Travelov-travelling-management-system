export const COLORS = {
  primary: {
    50: '#eef2ff',
    100: '#e0e7ff',
    500: '#6366f1', // Travelov Indigo
    600: '#4f46e5',
    700: '#4338ca',
    900: '#312e81'
  },
  accent: {
    50: '#ecfdf5',
    500: '#10b981', // Emerald Explorer
    600: '#059669',
    700: '#047857'
  },
  amber: {
    50: '#fffbeb',
    500: '#f59e0b', // Sunshine Journey
    600: '#d97706'
  },
  rose: {
    50: '#fff1f2',
    500: '#f43f5e',
    600: '#e11d48'
  },
  neutral: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a'
  }
} as const;

export const BREAKPOINTS = {
  sm: '640px',
  md: '768px',
  lg: '1024px',
  xl: '1280px',
  '2xl': '1536px'
} as const;

export const SHADOWS = {
  sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
} as const;

export const TRAVEL_THEME = {
  primary: {
    oceanBlue: '#0B3954',
    teal: '#087E8B',
    skyBlue: '#3FA7D6'
  },
  accent: {
    sunsetOrange: '#F4A261',
    coral: '#E76F51',
    warmYellow: '#F6BD60'
  },
  background: {
    softSand: '#FFF9F2',
    white: '#FFFFFF',
    lightBlue: '#F3F8FA'
  },
  text: {
    deepNavy: '#102A43',
    secondaryGray: '#627D98',
    mutedGray: '#829AB1'
  },
  radius: {
    sm: '8px',
    md: '14px',
    lg: '20px',
    full: '9999px'
  },
  shadow: {
    subtle: '0 4px 20px rgba(11, 57, 84, 0.06)',
    card: '0 8px 30px rgba(11, 57, 84, 0.08)',
    elevated: '0 20px 40px rgba(11, 57, 84, 0.12)'
  }
} as const;

