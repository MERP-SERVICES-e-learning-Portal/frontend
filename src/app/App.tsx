import { RouterProvider } from 'react-router-dom';
import { BrandLoadingScreen } from '@/components/shared/BrandLoadingScreen';
import { AppProviders } from './providers';
import { router } from './router';

export default function App() {
  return (
    <AppProviders>
      <BrandLoadingScreen />
      <RouterProvider router={router} />
    </AppProviders>
  );
}
