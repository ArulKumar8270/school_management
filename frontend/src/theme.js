import { createTheme } from '@mui/material/styles';
import { INSTIKIT } from './theme/instikit';

const theme = createTheme({
  palette: {
    primary: {
      main: INSTIKIT.maroon,
      light: '#C45A7C',
      dark: INSTIKIT.maroonDark,
      contrastText: '#ffffff',
    },
    secondary: {
      main: INSTIKIT.signIn,
      light: '#D4A8B4',
      dark: INSTIKIT.signInHover,
      contrastText: '#ffffff',
    },
    success: {
      main: '#22c55e',
      light: '#86efac',
      dark: '#16a34a',
    },
    error: {
      main: '#ef4444',
      light: '#f87171',
      dark: '#dc2626',
    },
    warning: {
      main: '#f59e0b',
      light: '#fbbf24',
      dark: '#d97706',
    },
    background: {
      default: INSTIKIT.pageBg,
      paper: INSTIKIT.cardBg,
    },
    text: {
      primary: INSTIKIT.text,
      secondary: INSTIKIT.muted,
    },
  },
  typography: {
    fontFamily: '"Poppins", "Segoe UI", "Helvetica Neue", Arial, sans-serif',
    h1: { fontSize: '3.5rem', fontWeight: 800, lineHeight: 1.2, letterSpacing: '-0.02em' },
    h2: { fontSize: '3rem', fontWeight: 700, lineHeight: 1.3, letterSpacing: '-0.01em' },
    h3: { fontSize: '2.5rem', fontWeight: 700, lineHeight: 1.4 },
    h4: { fontSize: '2rem', fontWeight: 600, lineHeight: 1.4 },
    h5: { fontSize: '1.5rem', fontWeight: 600, lineHeight: 1.5 },
    h6: { fontSize: '1.25rem', fontWeight: 600, lineHeight: 1.5 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
    body2: { fontSize: '0.875rem', lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          padding: '10px 24px',
          fontSize: '1rem',
          fontWeight: 600,
          textTransform: 'none',
          boxShadow: 'none',
        },
        contained: {
          '&:hover': { boxShadow: 'none' },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 4px 14px rgba(0,0,0,0.08)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        rounded: { borderRadius: 16 },
        elevation1: { boxShadow: '0 2px 8px rgba(0,0,0,0.05)' },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            backgroundColor: INSTIKIT.inputBg,
            '& fieldset': { borderColor: 'transparent' },
            '&:hover fieldset': { borderColor: INSTIKIT.maroon },
            '&.Mui-focused fieldset': { borderColor: INSTIKIT.maroon, borderWidth: 1 },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontWeight: 600, borderRadius: 999 },
      },
    },
  },
});

export default theme;
