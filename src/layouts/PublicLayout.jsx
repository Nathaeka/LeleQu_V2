import React, { useEffect, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar.jsx';
import { Footer } from '../components/layout/Footer.jsx';
import { ToastContainer } from '../components/common/Toast.jsx';
import { ProductDetailModal } from '../components/products/ProductDetailModal.jsx';
import { OrderModal } from '../components/orders/OrderModal.jsx';

export const PublicLayout = () => {
  const { pathname } = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#18201E]">
      <Navbar />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[50vh] flex items-center justify-center text-sm text-[#52605C]">
              Memuat halaman...
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <ProductDetailModal />
      <OrderModal />
      <ToastContainer />
    </div>
  );
};
