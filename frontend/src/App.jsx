import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppProvider } from './context/AppContext.jsx';

// Eager Public Layout & Landing Page for fast initial paint
import { PublicLayout } from './layouts/PublicLayout.jsx';
import { HomePage } from './pages/public/HomePage.jsx';

// Lazy-loaded Secondary Public Pages
const AboutPage = lazy(() =>
  import('./pages/public/AboutPage.jsx').then((m) => ({ default: m.AboutPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/public/ProductsPage.jsx').then((m) => ({ default: m.ProductsPage }))
);
const OrderPage = lazy(() =>
  import('./pages/public/OrderPage.jsx').then((m) => ({ default: m.OrderPage }))
);
const ArticlesPage = lazy(() =>
  import('./pages/public/ArticlesPage.jsx').then((m) => ({ default: m.ArticlesPage }))
);
const ArticleDetailPage = lazy(() =>
  import('./pages/public/ArticleDetailPage.jsx').then((m) => ({ default: m.ArticleDetailPage }))
);
const ContactPage = lazy(() =>
  import('./pages/public/ContactPage.jsx').then((m) => ({ default: m.ContactPage }))
);

// Lazy-loaded Admin Layout & Pages (only downloaded when accessing /admin)
const AdminLogin = lazy(() =>
  import('./pages/admin/AdminLogin.jsx').then((m) => ({ default: m.AdminLogin }))
);
const AdminLayout = lazy(() =>
  import('./layouts/AdminLayout.jsx').then((m) => ({ default: m.AdminLayout }))
);
const DashboardOverview = lazy(() =>
  import('./pages/admin/DashboardOverview.jsx').then((m) => ({ default: m.DashboardOverview }))
);
const ManageProducts = lazy(() =>
  import('./pages/admin/ManageProducts.jsx').then((m) => ({ default: m.ManageProducts }))
);
const ManageArticles = lazy(() =>
  import('./pages/admin/ManageArticles.jsx').then((m) => ({ default: m.ManageArticles }))
);
const ManageSettings = lazy(() =>
  import('./pages/admin/ManageSettings.jsx').then((m) => ({ default: m.ManageSettings }))
);

const RouteFallback = () => (
  <div className="min-h-[50vh] flex items-center justify-center text-sm text-[#52605C]">
    Memuat halaman...
  </div>
);

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <BrowserRouter>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              {/* Public Website Routes */}
              <Route path="/" element={<PublicLayout />}>
                <Route index element={<HomePage />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="order" element={<OrderPage />} />
                <Route path="articles" element={<ArticlesPage />} />
                <Route path="articles/:slug" element={<ArticleDetailPage />} />
                <Route path="contact" element={<ContactPage />} />
              </Route>

              {/* Admin Login */}
              <Route path="/admin/login" element={<AdminLogin />} />

              {/* Admin Dashboard Routes (Protected, /admin only) */}
              <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardOverview />} />
                <Route path="products" element={<ManageProducts />} />
                <Route path="articles" element={<ManageArticles />} />
                <Route path="settings" element={<ManageSettings />} />
              </Route>

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </AppProvider>
    </MotionConfig>
  );
}
