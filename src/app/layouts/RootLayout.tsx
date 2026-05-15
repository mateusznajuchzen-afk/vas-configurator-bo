import { Outlet } from 'react-router';
import { ThemeProvider, CssBaseline } from '@mui/material';
import BlackBelt from '../../imports/BlackBelt-1/BlackBelt';
import { figmaTheme } from '../theme';

export default function RootLayout() {
  return (
    <ThemeProvider theme={figmaTheme}>
      <CssBaseline />
      <BlackBelt />
      <Outlet />
    </ThemeProvider>
  );
}
