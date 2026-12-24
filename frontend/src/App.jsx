import React, { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';

// Layouts
import MainLayout from './layouts/MainLayout';
import UserLayout from './layouts/UserLayout';
import AdminLayout from './layouts/AdminLayout';

// Auth Guards
import { ProtectedRoute, AdminRoute } from './components/auth/RouteGuards';

// Public Pages (HomePage is kept eager for immediate first paint on /)
import HomePage from './pages/public/HomePage';

// Lazy-loaded secondary public pages (Splits code so mobile visitors only download HomePage on initial visit)
const PropertiesPage = lazy(() => import('./pages/public/PropertiesPage'));
const PropertyDetailPage = lazy(() => import('./pages/public/PropertyDetailPage'));
const ProjectsPage = lazy(() => import('./pages/public/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/public/ProjectDetailPage'));
const AdvisoryPage = lazy(() => import('./pages/public/AdvisoryPage'));
const ContactPage = lazy(() => import('./pages/public/ContactPage'));
const DevelopersListPage = lazy(() => import('./pages/public/DevelopersListPage'));
const DeveloperProfilePage = lazy(() => import('./pages/public/DeveloperProfilePage'));
const NotFoundPage = lazy(() => import('./pages/public/NotFoundPage'));
const FlatsForRentGurugramPage = lazy(() => import('./pages/public/FlatsForRentGurugramPage'));
const PropertiesInDelhiPage = lazy(() => import('./pages/public/PropertiesInDelhiPage'));
const PropertiesInGurugramPage = lazy(() => import('./pages/public/PropertiesInGurugramPage'));
const PropertiesInNoidaPage = lazy(() => import('./pages/public/PropertiesInNoidaPage'));

// Programmatic SEO Master Landing Page (Lazy loaded)
const ProgrammaticLandingPage = lazy(() => import('./pages/public/ProgrammaticLandingPage'));
import { PROGRAMMATIC_PAGES, PROGRAMMATIC_ALIASES, CITY_PAGE_ALIASES } from './utils/programmaticSeoConfig';

// Lazy Secondary Public & Legal Pages
const TermsPage = lazy(() => import('./pages/public/TermsPage'));
const PrivacyPage = lazy(() => import('./pages/public/PrivacyPage'));
const SitemapPage = lazy(() => import('./pages/public/SitemapPage'));
const EntityMapPage = lazy(() => import('./pages/public/EntityMapPage'));

// Lazy Auth Pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));

// Lazy User Dashboard Pages
const UserDashboardPage = lazy(() => import('./pages/user/UserDashboardPage'));
const UserFavoritesPage = lazy(() => import('./pages/user/UserFavoritesPage'));
const UserEnquiriesPage = lazy(() => import('./pages/user/UserEnquiriesPage'));
const UserProfilePage = lazy(() => import('./pages/user/UserProfilePage'));

// Lazy Admin Console Pages (heavy forms, tables, icons)
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminDevelopersPage = lazy(() => import('./pages/admin/AdminDevelopersPage'));
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage'));
const AdminProjectFormPage = lazy(() => import('./pages/admin/AdminProjectFormPage'));
const AdminPropertiesPage = lazy(() => import('./pages/admin/AdminPropertiesPage'));
const AdminPropertyFormPage = lazy(() => import('./pages/admin/AdminPropertyFormPage'));
const AdminEnquiriesPage = lazy(() => import('./pages/admin/AdminEnquiriesPage'));
const AdminUsersPage = lazy(() => import('./pages/admin/AdminUsersPage'));

// Minimal loading spinner for lazy-loaded route transitions
function RouteLoadingSpinner() {
  return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{
        width: '36px',
        height: '36px',
        border: '3px solid rgba(200, 169, 106, 0.2)',
        borderTopColor: '#c8a96a',
        borderRadius: '50%',
        animation: 'spin 0.8s linear infinite'
      }} />
    </div>
  );
}

// /properties/slug/:slug and /projects/slug/:slug are legacy duplicates of /properties/:slug and /projects/:slug.
function LegacySlugRedirect({ base }) {
  const { slug } = useParams();
  return <Navigate to={`${base}/${slug}`} replace />;
}

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '518108375653-vi62hfvroinsug0bkj0rmdd04l3saug5.apps.googleusercontent.com';

class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem', textAlign: 'center' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '0.75rem', color: '#0F172A' }}>
            Something went wrong
          </h1>
          <p style={{ color: '#475569', marginBottom: '1.25rem', maxWidth: '420px' }}>
            An unexpected display error occurred. Please reload the page to continue.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <ToastProvider>
        <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
          <AuthProvider>
          <AppErrorBoundary>
          <Suspense fallback={<RouteLoadingSpinner />}>
            <Routes>
              {/* Public Layout */}
              <Route element={<MainLayout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/properties" element={<PropertiesPage />} />
                
                {/* City hub pages (primary URLs) */}
                <Route path="/properties-in-delhi" element={<PropertiesInDelhiPage />} />
                <Route path="/properties-in-gurugram" element={<PropertiesInGurugramPage />} />
                <Route path="/properties-in-noida" element={<PropertiesInNoidaPage />} />
                <Route path="/flats-for-rent-in-gurugram" element={<FlatsForRentGurugramPage />} />

                {/* Programmatic landing pages: generated from PROGRAMMATIC_PAGES (single source of truth) */}
                {PROGRAMMATIC_PAGES.map((slug) => (
                  <Route key={slug} path={`/${slug}`} element={<ProgrammaticLandingPage presetSlug={slug} />} />
                ))}

                {/* Duplicate spellings redirect to their primary URL (nginx also sends a real 301 in production) */}
                {Object.entries({ ...CITY_PAGE_ALIASES, ...PROGRAMMATIC_ALIASES }).map(([from, to]) => (
                  <Route key={from} path={`/${from}`} element={<Navigate to={`/${to}`} replace />} />
                ))}

                <Route path="/properties/:id" element={<PropertyDetailPage />} />
                <Route path="/properties/slug/:slug" element={<LegacySlugRedirect base="/properties" />} />
                <Route path="/property" element={<PropertyDetailPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/projects/:id" element={<ProjectDetailPage />} />
                <Route path="/projects/slug/:slug" element={<LegacySlugRedirect base="/projects" />} />
                <Route path="/developers" element={<DevelopersListPage />} />
                <Route path="/developers/:slug" element={<DeveloperProfilePage />} />
                <Route path="/builders" element={<Navigate to="/developers" replace />} />
                <Route path="/builders/:slug" element={<LegacySlugRedirect base="/developers" />} />
                <Route path="/advisory" element={<AdvisoryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/terms" element={<TermsPage />} />
                <Route path="/privacy" element={<PrivacyPage />} />
                <Route path="/sitemap" element={<SitemapPage />} />
                <Route path="/entity-map" element={<EntityMapPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />
              </Route>

              {/* User Dashboard Protected Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={<UserLayout />}>
                  <Route index element={<UserDashboardPage />} />
                  <Route path="favorites" element={<UserFavoritesPage />} />
                  <Route path="enquiries" element={<UserEnquiriesPage />} />
                  <Route path="profile" element={<UserProfilePage />} />
                </Route>
              </Route>

              {/* Admin Console Protected Routes */}
              <Route element={<AdminRoute />}>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="developers" element={<AdminDevelopersPage />} />
                  <Route path="projects" element={<AdminProjectsPage />} />
                  <Route path="projects/new" element={<AdminProjectFormPage />} />
                  <Route path="projects/edit/:id" element={<AdminProjectFormPage />} />
                  <Route path="properties" element={<AdminPropertiesPage />} />
                  <Route path="properties/new" element={<AdminPropertyFormPage />} />
                  <Route path="properties/edit/:id" element={<AdminPropertyFormPage />} />
                  <Route path="enquiries" element={<AdminEnquiriesPage />} />
                  <Route path="users" element={<AdminUsersPage />} />
                </Route>
              </Route>

              {/* 404 Catch-all */}
              <Route element={<MainLayout />}>
                <Route path="*" element={<NotFoundPage />} />
              </Route>
            </Routes>
          </Suspense>
          </AppErrorBoundary>
        </AuthProvider>
      </GoogleOAuthProvider>
    </ToastProvider>
  </BrowserRouter>
  );
}
