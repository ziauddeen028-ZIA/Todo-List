import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#2c4a3e',
      dark: '#1f362d',
      light: '#4d7263',
      contrastText: '#fffdf9',
    },
    secondary: {
      main: '#b45309',
    },
    success: {
      main: '#2c4a3e',
    },
    error: {
      main: '#9b2c2c',
    },
    background: {
      default: '#f6f2ea',
      paper: '#fffdf9',
    },
    text: {
      primary: '#1f1d1a',
      secondary: '#6b645c',
    },
    divider: '#ddd5c7',
  },
  typography: {
    fontFamily: '"Inter", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontFamily: '"Georgia", "Times New Roman", serif' },
    h2: { fontFamily: '"Georgia", "Times New Roman", serif' },
    h3: { fontFamily: '"Georgia", "Times New Roman", serif' },
    h4: { fontFamily: '"Georgia", "Times New Roman", serif' },
    h5: { fontFamily: '"Georgia", "Times New Roman", serif' },
    h6: { fontFamily: '"Georgia", "Times New Roman", serif' },
    button: {
      textTransform: 'none',
      fontWeight: 600,
      letterSpacing: '0.01em',
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: '0 2px 8px rgba(44, 74, 62, 0.18)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: '#fffdf9',
          boxShadow: '0 1px 2px rgba(31, 29, 26, 0.04), 0 6px 20px rgba(31, 29, 26, 0.04)',
          border: '1px solid #ddd5c7',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#fffdf9',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#d4cab9',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#9c9284',
          },
        },
      },
    },
  },
});

export default theme;
