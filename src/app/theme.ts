import { createElement } from 'react';
import { createTheme } from '@mui/material';
import { ChevronDownIcon } from './components/icons/ChevronDownIcon';

const FONT = '"Nunito", sans-serif';

export const figmaTheme = createTheme({
  palette: {
    primary: { main: '#4285f4', dark: '#3367d6' },
    text: { primary: '#222', secondary: '#888' },
    background: { default: '#ffffff', paper: '#ffffff' },
  },
  typography: {
    fontFamily: FONT,
    h1: { fontFamily: FONT, fontWeight: 700, fontSize: 34, lineHeight: '40px', color: '#222' },
    h5: { fontFamily: FONT, fontWeight: 700, fontSize: 34, lineHeight: '40px', color: '#222' },
    h6: { fontFamily: FONT, fontWeight: 700, fontSize: 20, lineHeight: '24px', color: '#222' },
    body1: { fontFamily: FONT, fontSize: 16, lineHeight: '24px', color: '#222' },
    body2: { fontFamily: FONT, fontSize: 16, lineHeight: '24px', color: '#222' },
    button: { fontFamily: FONT, fontWeight: 700, fontSize: 16, textTransform: 'none' },
  },
  shape: { borderRadius: 4 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
      },
    },
    MuiTextField: {
      defaultProps: { size: 'small', variant: 'outlined' },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          minHeight: 36,
          height: 36,
          borderRadius: 4,
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 16,
          lineHeight: '18px',
          color: '#222',
          backgroundColor: '#ffffff',
          '& fieldset': { borderColor: '#ccc' },
          '&:hover fieldset': { borderColor: '#888' },
          '&.Mui-focused fieldset': { borderColor: '#4285f4', borderWidth: '1px' },
          '&.Mui-disabled': { backgroundColor: 'transparent', opacity: 0.8 },
          '&.MuiInputBase-multiline': { height: 'auto', minHeight: 72, alignItems: 'flex-start', paddingTop: 6, paddingBottom: 6 },
        },
        input: {
          padding: '9px 16px',
          height: 18,
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 16,
          lineHeight: '18px',
          color: '#222',
          '&::placeholder': { color: '#888', opacity: 1 },
        },
        notchedOutline: { borderColor: '#ccc' },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 16,
          color: '#888',
          '&.MuiInputLabel-shrink': {
            fontSize: 12,
            color: '#888',
            backgroundColor: '#ffffff',
            paddingLeft: 4,
            paddingRight: 4,
          },
          '&.Mui-focused': { color: '#888' },
        },
      },
    },
    MuiSelect: {
      defaultProps: { size: 'small', IconComponent: ChevronDownIcon },
      styleOverrides: {
        select: {
          padding: '9px 16px',
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 16,
          lineHeight: '18px',
          color: '#222',
          minHeight: 'unset !important',
        },
        icon: {
          right: 8,
          top: 'calc(50% - 10px)',
          width: 20,
          height: 20,
          color: '#888',
          pointerEvents: 'none',
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: FONT,
          fontSize: 16,
          fontWeight: 600,
          color: '#222',
        },
      },
    },
    MuiAutocomplete: {
      defaultProps: {
        size: 'small',
        popupIcon: createElement(ChevronDownIcon),
      },
      styleOverrides: {
        popupIndicator: {
          width: 20,
          height: 20,
          color: '#888',
          '& svg': { width: 20, height: 20 },
          '&.MuiAutocomplete-popupIndicatorOpen': { transform: 'rotate(180deg)' },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          fontFamily: FONT,
          fontWeight: 700,
          fontSize: 16,
          lineHeight: '18px',
          height: 36,
          minWidth: 64,
          textTransform: 'none',
          borderRadius: 4,
          boxShadow: 'none',
          paddingLeft: 16,
          paddingRight: 16,
          '&:hover': { boxShadow: 'none' },
        },
        containedPrimary: {
          backgroundColor: '#4285f4',
          color: '#fff',
          '&:hover': { backgroundColor: '#3367d6' },
        },
        outlinedPrimary: {
          backgroundColor: '#fff',
          color: '#4285f4',
          borderColor: '#4285f4',
          borderWidth: '2px',
          '&:hover': { backgroundColor: '#fff', borderColor: '#3367d6', borderWidth: '2px', color: '#3367d6' },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          fontFamily: FONT,
          fontWeight: 600,
          fontSize: 16,
          borderRadius: 4,
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          fontFamily: FONT,
          fontWeight: 700,
          textTransform: 'none',
        },
      },
    },
    MuiSwitch: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          width: 34,
          height: 22,
          padding: 0,
          display: 'flex',
          alignItems: 'center',
        },
        switchBase: {
          padding: 0,
          margin: 4,
          transitionDuration: '300ms',
          '&.Mui-checked': {
            transform: 'translateX(12px)',
            color: '#222',
            '& + .MuiSwitch-track': {
              backgroundColor: '#ffffff',
              border: '2px solid #222',
              opacity: 1,
            },
            '& .MuiSwitch-thumb': {
              backgroundColor: '#222',
              border: '2px solid #222',
            },
          },
          '&.Mui-focusVisible + .MuiSwitch-track': {
            boxShadow: '0 0 0 1px #4285f4',
          },
          '&:hover': { backgroundColor: 'transparent' },
        },
        thumb: {
          boxSizing: 'border-box',
          width: 14,
          height: 14,
          backgroundColor: '#ffffff',
          border: '2px solid #222',
          boxShadow: 'none',
        },
        track: {
          borderRadius: 100,
          backgroundColor: '#ffffff',
          border: '2px solid #222',
          opacity: 1,
          boxSizing: 'border-box',
        },
      },
    },
  },
});
