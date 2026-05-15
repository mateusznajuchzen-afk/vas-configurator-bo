import { createHashRouter } from 'react-router';
import RootLayout from './layouts/RootLayout';
import VASListPage from './pages/VASListPage';
import VASFormPage from './pages/VASFormPage';
import VASCreatorPage from './pages/VASCreatorPage';
import VASDetailPage from './pages/VASDetailPage';

export const router = createHashRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: VASListPage,
      },
      {
        path: 'vas/new',
        Component: VASFormPage,
      },
      {
        path: 'vas/create',
        Component: VASCreatorPage,
      },
      {
        path: 'vas/:id',
        Component: VASDetailPage,
      },
      {
        path: 'vas/:id/edit',
        Component: VASCreatorPage,
      },
    ],
  },
]);
