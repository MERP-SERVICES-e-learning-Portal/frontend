import { lazy, Suspense, useEffect } from 'react';
import { createBrowserRouter, Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import { StudioCursor } from '@/components/shared/StudioCursor';
import { ErrorBoundary, PageSkeleton } from '@/components/ui';
import { trackPageView } from '@/lib/analytics';
import PublicLayout from '@/layouts/PublicLayout';
import StudentLayout from '@/layouts/StudentLayout';
import AdminShell from '@/layouts/AdminShell';
import { RequireAuth } from '@/components/shared/RequireAuth';
import { RequireAdmin, RequirePermission } from '@/features/admin/auth/RequireAdmin';
import HomePage from '@/features/public/pages/HomePage';
import CataloguePage from '@/features/public/pages/CataloguePage';
import CourseDetailPage from '@/features/public/pages/CourseDetailPage';
import Merp500Page from '@/features/public/pages/Merp500Page';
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
import LoginPage from '@/features/auth/pages/LoginPage';
import RegisterPage from '@/features/auth/pages/RegisterPage';
import StudentDashboardPage from '@/features/student/pages/StudentDashboardPage';
import MyCoursesPage from '@/features/student/pages/MyCoursesPage';
import CoursePlayerPage from '@/features/student/pages/CoursePlayerPage';
import AssessmentsPage from '@/features/student/pages/AssessmentsPage';
import OrdersPage from '@/features/student/pages/OrdersPage';
import ProfilePage from '@/features/student/pages/ProfilePage';
import CheckoutCallbackPage from '@/features/student/pages/CheckoutCallbackPage';

const PublicFormPage = lazy(() => import('@/features/admin/PublicFormPage'));
const AdminDashboardPage = lazy(() => import('@/features/admin/DashboardPage'));
const WebStudioPage = lazy(() => import('@/features/admin/WebStudioPage'));
const LeadsInboxPage = lazy(() => import('@/features/admin/LeadsInboxPage'));
const AdminCoursesPage = lazy(() => import('@/features/admin/BackendCoursesPage'));
const CourseAnalyticsPage = lazy(() => import('@/features/admin/CourseAnalyticsPage'));
const StudentsPage = lazy(() => import('@/features/admin/StudentsPage'));
const VerificationsPage = lazy(() => import('@/features/admin/VerificationsPage'));
const AssignmentsPage = lazy(() => import('@/features/admin/AssignmentsPage'));
const AiGradingPage = lazy(() => import('@/features/admin/AiGradingPage'));
const CertificatesPage = lazy(() => import('@/features/admin/CertificatesPage'));
const FinanceTrackerPage = lazy(() => import('@/features/admin/FinanceTrackerPage'));
const CouponsPage = lazy(() => import('@/features/admin/CouponsPage'));
const EngagementPage = lazy(() => import('@/features/admin/EngagementPage'));
const EmailMarketingPage = lazy(() => import('@/features/admin/EmailMarketingPage'));
const MailDeliveryPage = lazy(() => import('@/features/admin/MailDeliveryPage'));
const OnboardingPage = lazy(() => import('@/features/admin/OnboardingPage'));
const FormsBuilderPage = lazy(() => import('@/features/admin/FormsBuilderPage'));
const SurveysPage = lazy(() => import('@/features/admin/SurveysPage'));
const StorageVaultPage = lazy(() => import('@/features/admin/StorageVaultPage'));
const ApprovalsPage = lazy(() => import('@/features/admin/ApprovalsPage'));
const AutomationPage = lazy(() => import('@/features/admin/AutomationPage'));
const PlatformOpsPage = lazy(() => import('@/features/admin/PlatformOpsPage'));
const AuditPage = lazy(() => import('@/features/admin/AuditPage'));
const AdminProfilePage = lazy(() => import('@/features/admin/ProfilePage'));

function withSuspense(node: JSX.Element) {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageSkeleton />}>{node}</Suspense>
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
          { path: '/f/:slug', element: withSuspense(<PublicFormPage />) },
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
          { path: 'checkout/callback', element: <CheckoutCallbackPage /> },
          { path: 'profile', element: <ProfilePage /> },
        ],
      },
      {
        path: '/admin',
        element: (
          <RequireAdmin>
            <AdminShell />
          </RequireAdmin>
        ),
        children: [
          { index: true, element: withSuspense(<AdminDashboardPage />) },
          {
            path: 'web-studio',
            element: <RequirePermission permission="courses:write">{withSuspense(<WebStudioPage />)}</RequirePermission>,
          },
          {
            path: 'inbox',
            element: <RequirePermission permission="marketing:manage">{withSuspense(<LeadsInboxPage />)}</RequirePermission>,
          },
          { path: 'courses', element: withSuspense(<AdminCoursesPage />) },
          {
            path: 'students',
            element: <RequirePermission permission="students:read">{withSuspense(<StudentsPage />)}</RequirePermission>,
          },
          {
            path: 'verifications',
            element: <RequirePermission permission="kyc:review">{withSuspense(<VerificationsPage />)}</RequirePermission>,
          },
          {
            path: 'assignments',
            element: <RequirePermission permission="assessments:manage">{withSuspense(<AssignmentsPage mode="assessments" />)}</RequirePermission>,
          },
          {
            path: 'ai-grading',
            element: <RequirePermission permission="assessments:manage">{withSuspense(<AiGradingPage />)}</RequirePermission>,
          },
          {
            path: 'certificates',
            element: <RequirePermission permission="certificates:read">{withSuspense(<CertificatesPage />)}</RequirePermission>,
          },
          {
            path: 'finance',
            element: <RequirePermission permission="commerce:read">{withSuspense(<FinanceTrackerPage />)}</RequirePermission>,
          },
          {
            path: 'coupons',
            element: <RequirePermission permission="commerce:read">{withSuspense(<CouponsPage />)}</RequirePermission>,
          },
          { path: 'engagement', element: withSuspense(<EngagementPage />) },
          { path: 'analytics', element: withSuspense(<CourseAnalyticsPage />) },
          {
            path: 'email-marketing',
            element: <RequirePermission permission="marketing:manage">{withSuspense(<EmailMarketingPage />)}</RequirePermission>,
          },
          {
            path: 'mail-delivery',
            element: <RequirePermission permission="mail:ops">{withSuspense(<MailDeliveryPage />)}</RequirePermission>,
          },
          {
            path: 'onboarding',
            element: <RequirePermission permission="onboarding:manage">{withSuspense(<OnboardingPage />)}</RequirePermission>,
          },
          {
            path: 'forms',
            element: <RequirePermission permission="forms:manage">{withSuspense(<FormsBuilderPage mode="EVENT" />)}</RequirePermission>,
          },
          {
            path: 'surveys',
            element: <RequirePermission permission="forms:manage">{withSuspense(<SurveysPage />)}</RequirePermission>,
          },
          {
            path: 'storage',
            element: <RequirePermission permission="storage:manage">{withSuspense(<StorageVaultPage />)}</RequirePermission>,
          },
          {
            path: 'approvals',
            element: <RequirePermission permission="approvals:decide">{withSuspense(<ApprovalsPage />)}</RequirePermission>,
          },
          {
            path: 'automation',
            element: <RequirePermission permission="automation:manage">{withSuspense(<AutomationPage />)}</RequirePermission>,
          },
          {
            path: 'dlq',
            element: <RequirePermission permission="automation:manage">{withSuspense(<AutomationPage />)}</RequirePermission>,
          },
          {
            path: 'platform',
            element: <RequirePermission permission="platform:ops">{withSuspense(<PlatformOpsPage />)}</RequirePermission>,
          },
          {
            path: 'audit',
            element: <RequirePermission permission="audit:read">{withSuspense(<AuditPage />)}</RequirePermission>,
          },
          { path: 'profile', element: withSuspense(<AdminProfilePage />) },
        ],
      },
    ],
  },
]);
