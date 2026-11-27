import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#F58220',
      light: '#FFB35C',
      dark: '#C65C08',
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: '#FFB000',
      light: '#FFD166',
      dark: '#C77D00',
      contrastText: '#1D2226'
    },
    background: {
      default: '#1F2428',
      paper: '#282E33'
    },
    text: {
      primary: '#F7F3EE',
      secondary: '#B8BDC2'
    },
    divider: '#3B4248',
    success: {
      main: '#FFB000',
      contrastText: '#1D2226'
    },
    warning: {
      main: '#FFD166',
      contrastText: '#1D2226'
    },
    error: {
      main: '#FF6B5E'
    }
  },
  shape: {
    borderRadius: 8
  },
  typography: {
    fontFamily: ['Inter', 'Roboto', 'Arial', 'sans-serif'].join(','),
    h4: {
      fontWeight: 700
    },
    h6: {
      fontWeight: 700
    },
    body2: {
      lineHeight: 1.55
    },
    caption: {
      lineHeight: 1.4
    }
  },
  components: {
    MuiButton: {
      defaultProps: {
        variant: 'contained'
      },
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 700
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: '1px solid #3B4248',
          boxShadow: '0 1px 2px rgba(0, 0, 0, 0.18)',
          backgroundImage: 'none'
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          color: '#FFB35C',
          fontWeight: 800,
          backgroundColor: '#22282D'
        },
        root: {
          borderBottom: '1px solid #3B4248'
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none'
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontWeight: 700
        }
      }
    }
  }
});
