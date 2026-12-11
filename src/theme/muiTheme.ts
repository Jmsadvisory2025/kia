import { createTheme } from '@mui/material/styles'

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#05141F',
      light: '#1B2D3D',
      dark: '#020A10',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#BB162B',
      light: '#D93B4E',
      dark: '#9B1122',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FFFFFF',
      paper: '#F8F9FB',
    },
    text: {
      primary: '#05141F',
      secondary: '#52606D',
    },
    divider: '#E2E6EC',
  },
  typography: {
    fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
    h1: { fontFamily: "'Outfit', sans-serif", fontWeight: 700 },
    h2: { fontFamily: "'Outfit', sans-serif", fontWeight: 700 },
    h3: { fontFamily: "'Outfit', sans-serif", fontWeight: 600 },
    h4: { fontFamily: "'Outfit', sans-serif", fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiSlider: {
      styleOverrides: {
        root: {
          color: '#BB162B',
          height: 6,
        },
        thumb: {
          width: 20,
          height: 20,
          backgroundColor: '#FFFFFF',
          border: '3px solid #BB162B',
          boxShadow: '0 4px 12px rgba(187, 22, 43, 0.28)',
          '&:hover, &.Mui-focusVisible': {
            boxShadow: '0 0 0 6px rgba(187, 22, 43, 0.14)',
          },
        },
        rail: {
          backgroundColor: '#E2E6EC',
          opacity: 1,
        },
      },
    },
    MuiStepIcon: {
      styleOverrides: {
        root: {
          color: '#E2E6EC',
          '&.Mui-active': {
            color: '#05141F',
          },
          '&.Mui-completed': {
            color: '#BB162B',
          },
        },
      },
    },
    MuiTextField: {
      defaultProps: {
        variant: 'outlined',
        size: 'small',
      },
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            backgroundColor: '#FFFFFF',
            borderRadius: 12,
            '& fieldset': {
              borderColor: '#E2E6EC',
            },
            '&:hover fieldset': {
              borderColor: '#05141F',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#05141F',
              borderWidth: 1.5,
            },
          },
        },
      },
    },
    MuiRating: {
      styleOverrides: {
        iconFilled: {
          color: '#F59E0B',
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: 14,
        },
      },
    },
  },
})
