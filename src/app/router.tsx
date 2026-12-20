import { lazy, Suspense, useEffect } from 'react';
import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { StudioCursor } from '@/components/shared/StudioCursor';
import { BrandLoadingScreen, RouteLoadingScreen } from '@/components/shared/BrandLoadingScreen';
import { ErrorBoundary } from '@/components/ui';
import { trackPageView } from '@/lib/analytics';
import { getLmsUrl } from '@/lib/lmsUrl';
import { sanitizeSafeHref } from '@/lib/security';
import PublicLayout from '@/layouts/PublicLayout';
import HomePage from '@/features/public/pages/HomePage';
import CataloguePage from '@/features/public/pages/CataloguePage';
import CourseDetailPage from '@/features/public/pages/CourseDetailPage';
import Merp500Page from '@/features/public/pages/Merp500Page';
import PricingPage from '@/features/public/pages/PricingPage';
import VerifyCertificatePage from '@/features/public/pages/VerifyCertificatePage';
import AboutPage from '@/features/public/pages/AboutPage';
import ContactPage from '@/features/public/pages/ContactPage';
import { NotFoundPage } from '@/features/public/pages/InfoPages';
import {
  AccessibilityPage,
  CookiePolicyPage,
  HonorCodePage,
  PrivacyPage,
  RefundPolicyPage,
  TermsPage,
} from '@/features/public/pages/LegalPages';

const PublicFormPage = lazy(() => import('@/features/public/pages/PublicFormPage'));

function AdminPortalRedirect() {
  useEffect(() => {
    const target = sanitizeSafeHref(import.meta.env.VITE_ADMIN_PORTAL_URL, 'http://localhost:5174');
    window.location.replace(target);
  }, []);
  return <RouteLoadingScreen label="Redirecting to Admin Portal…" />;
}

function LmsPortalRedirect({ path = '' }: { path?: string }) {
  useEffect(() => {
    window.location.replace(getLmsUrl(path));
  }, [path]);
  return <RouteLoadingScreen label="Opening MERP Learner Portal…" />;
}

function withSuspense(node: JSX.Element) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<RouteLoadingScreen />}>{node}</Suspense>
    </ErrorBoundary>
  );
}

function RootShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <>
      <BrandLoadingScreen routeKey={pathname} />
      <StudioCursor />
      <ScrollRestoration />
      <Outlet />
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <RootShell />,
    children: [
      {
        element: <PublicLayout />,
        children: [
          { path: '/', element: <HomePage /> },
          { path: '/courses', element: <CataloguePage /> },
          { path: '/courses/:courseId', element: <CourseDetailPage /> },
          { path: '/merp500', element: <Merp500Page /> },
          { path: '/pricing', element: <PricingPage /> },
          { path: '/verify', element: <VerifyCertificatePage /> },
          { path: '/verify/:hash', element: <VerifyCertificatePage /> },
          { path: '/about', element: <AboutPage /> },
          { path: '/contact', element: <ContactPage /> },
          { path: '/terms', element: <TermsPage /> },
          { path: '/privacy', element: <PrivacyPage /> },
          { path: '/refunds', element: <RefundPolicyPage /> },
          { path: '/cookies', element: <CookiePolicyPage /> },
          { path: '/honor-code', element: <HonorCodePage /> },
          { path: '/accessibility', element: <AccessibilityPage /> },
          { path: '/f/:slug', element: withSuspense(<PublicFormPage />) },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      { path: '/login', element: <LmsPortalRedirect path="/login" /> },
      { path: '/register', element: <LmsPortalRedirect path="/register" /> },
      { path: '/app/*', element: <LmsPortalRedirect /> },
      { path: '/app', element: <LmsPortalRedirect /> },
      { path: '/admin/*', element: <AdminPortalRedirect /> },
      { path: '/admin', element: <AdminPortalRedirect /> },
    ],
  },
]);
