import { useEffect } from 'react';
import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { StudioCursor } from '@/components/shared/StudioCursor';
import { trackPageView } from '@/lib/analytics';
import PublicLayout from '@/layouts/PublicLayout';
import StudentLayout from '@/layouts/StudentLayout';
import { RequireAuth } from '@/components/shared/RequireAuth';
import HomePage from '@/features/public/pages/HomePage';
import CataloguePage from '@/features/public/pages/CataloguePage';
import CourseDetailPage from '@/features/public/pages/CourseDetailPage';
import Merp500Page from '@/features/public/pages/Merp500Page';
import VerifyCertificatePage from '@/features/public/pages/VerifyCertificatePage';
import { AboutPage, ContactPage, NotFoundPage } from '@/features/public/pages/InfoPages';
import {
  AccessibilityPage,
  CookiePolicyPage,
  HonorCodePage,
  PrivacyPage,
  RefundPolicyPage,
  TermsPage,
} from '@/features/public/pages/LegalPages';
import LoginPage from '@/features/auth/pages/LoginPage';
import RegisterPage from '@/features/auth/pages/RegisterPage';
import StudentDashboardPage from '@/features/student/pages/StudentDashboardPage';
import MyCoursesPage from '@/features/student/pages/MyCoursesPage';
import CoursePlayerPage from '@/features/student/pages/CoursePlayerPage';
import AssessmentsPage from '@/features/student/pages/AssessmentsPage';
import OrdersPage from '@/features/student/pages/OrdersPage';
import ProfilePage from '@/features/student/pages/ProfilePage';

function RootShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    trackPageView(pathname);
  }, [pathname]);

  return (
    <>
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
          { path: '*', element: <NotFoundPage /> },
        ],
      },
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      {
        path: '/app',
        element: (
          <RequireAuth>
            <StudentLayout />
          </RequireAuth>
        ),
        children: [
          { index: true, element: <StudentDashboardPage /> },
          { path: 'courses', element: <MyCoursesPage /> },
          { path: 'courses/:courseId', element: <CoursePlayerPage /> },
          { path: 'assessments', element: <AssessmentsPage /> },
          { path: 'orders', element: <OrdersPage /> },
          { path: 'profile', element: <ProfilePage /> },
        ],
      },
    ],
  },
]);
