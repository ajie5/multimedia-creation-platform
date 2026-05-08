import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { ProtectedRoute } from './route_guards';
import { AppLayout } from '../components/layout/AppLayout';
import { HomePage } from '../pages/home/HomePage';
import { Spin } from 'antd';

const PortfolioPage = lazy(() => import('../pages/portfolio/PortfolioPage').then((m) => ({ default: m.PortfolioPage })));
const PortfolioDetailPage = lazy(() => import('../pages/portfolio/PortfolioDetailPage').then((m) => ({ default: m.PortfolioDetailPage })));
const BlogPage = lazy(() => import('../pages/blog/BlogPage').then((m) => ({ default: m.BlogPage })));
const BlogDetailPage = lazy(() => import('../pages/blog/BlogDetailPage').then((m) => ({ default: m.BlogDetailPage })));
const LoginPage = lazy(() => import('../pages/auth/LoginPage').then((m) => ({ default: m.LoginPage })));
const RegisterPage = lazy(() => import('../pages/auth/RegisterPage').then((m) => ({ default: m.RegisterPage })));
const DashboardPage = lazy(() => import('../pages/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage })));
const AboutPage = lazy(() => import('../pages/about/AboutPage').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() => import('../pages/contact/ContactPage').then((m) => ({ default: m.ContactPage })));
const ForbiddenPage = lazy(() => import('../pages/error/ForbiddenPage').then((m) => ({ default: m.ForbiddenPage })));
const NotFoundPage = lazy(() => import('../pages/error/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function SuspenseWrapper({ children }: { children: ReactNode }) {
  return <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center"><Spin size="large" /></div>}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <SuspenseWrapper><AboutPage /></SuspenseWrapper> },
      { path: 'contact', element: <SuspenseWrapper><ContactPage /></SuspenseWrapper> },
      { path: 'portfolio', element: <SuspenseWrapper><PortfolioPage /></SuspenseWrapper> },
      { path: 'portfolio/:id', element: <SuspenseWrapper><PortfolioDetailPage /></SuspenseWrapper> },
      { path: 'blog', element: <SuspenseWrapper><BlogPage /></SuspenseWrapper> },
      { path: 'blog/:id', element: <SuspenseWrapper><BlogDetailPage /></SuspenseWrapper> },
      { path: 'login', element: <SuspenseWrapper><LoginPage /></SuspenseWrapper> },
      { path: 'register', element: <SuspenseWrapper><RegisterPage /></SuspenseWrapper> },
      { path: '403', element: <SuspenseWrapper><ForbiddenPage /></SuspenseWrapper> },
      {
        element: <ProtectedRoute />,
        children: [{ path: 'dashboard/*', element: <SuspenseWrapper><DashboardPage /></SuspenseWrapper> }]
      },
      { path: '*', element: <SuspenseWrapper><NotFoundPage /></SuspenseWrapper> }
    ]
  }
]);
