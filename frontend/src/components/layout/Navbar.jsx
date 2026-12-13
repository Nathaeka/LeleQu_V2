import React, { useState, useRef, useLayoutEffect, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext.jsx';
import { Menu, X, ShoppingBag } from 'lucide-react';

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { openOrderModal } = useApp();
  const linkRefs = useRef({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tentang Kami', path: '/about' },
    { name: 'Produk Ikan', path: '/products' },
    { name: 'Artikel', path: '/articles' },
    { name: 'Pemesanan', path: '/order' },
    { name: 'Hubungi Kami', path: '/contact' },
  ];

  const isActive = useCallback(
    (path) => {
      if (path === '/') return location.pathname === '/';
      return location.pathname.startsWith(path);
    },
    [location.pathname]
  );

  const updateIndicator = useCallback(() => {
    const activeLink = navLinks.find((link) => isActive(link.path));
    const el = activeLink ? linkRefs.current[activeLink.path] : null;
    if (el) {
      setIndicator({
        left: el.offsetLeft,
        width: el.offsetWidth,
        visible: true,
      });
    } else {
      setIndicator((prev) => ({ ...prev, visible: false }));
    }
  }, [isActive]);

  useLayoutEffect(() => {
    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [updateIndicator]);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#D8DFDC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 gap-8">
          {/* Zone 1: Brand Wordmark with Catfish Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-9 h-9 rounded-lg bg-[#0E342D] flex items-center justify-center p-1.5 group-hover:bg-[#1B5E50] transition-colors overflow-hidden">
              <img
                src="/assets/foto/logo_lele2_58eae7d6.png"
                alt="Logo LeleQu"
                className="w-6 h-6 object-contain brightness-0 invert"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-[#0E342D] leading-tight">
                LeleQu
              </span>
              <span className="text-[11px] font-medium text-[#52605C] hidden sm:block leading-tight">
                Budidaya & Pasokan Lele
              </span>
            </div>
          </Link>

          {/* Zone 2: Navigation Links */}
          <nav className="relative hidden md:flex items-center gap-7 text-sm font-medium">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  ref={(el) => {
                    linkRefs.current[link.path] = el;
                  }}
                  to={link.path}
                  className={`relative whitespace-nowrap transition-colors py-1.5 ${
                    active
                      ? 'text-[#0E342D] font-semibold'
                      : 'text-[#52605C] hover:text-[#0E342D]'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
            {indicator.visible && (
              <span
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: `${indicator.width}px`,
                }}
                className="absolute left-0 bottom-0 h-0.5 bg-[#1B5E50] rounded-full pointer-events-none transition-[transform,width] duration-250 ease-out"
              />
            )}
          </nav>

          {/* Zone 3: Actions (CTA) */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <button
              onClick={() => openOrderModal()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#1B5E50] hover:bg-[#0E342D] rounded-lg transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Pesan Lele</span>
            </button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => openOrderModal()}
              className="px-3.5 py-2 text-xs font-semibold text-white bg-[#1B5E50] hover:bg-[#0E342D] rounded-lg transition-colors"
            >
              Pesan Lele
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#18201E] hover:bg-[#F3F5F4] focus:outline-none focus:ring-2 focus:ring-[#1B5E50]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence initial={false}>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="md:hidden border-b border-[#D8DFDC] bg-white overflow-hidden"
          >
            <div className="px-4 pt-3 pb-6 space-y-3">
              <div className="flex flex-col space-y-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'bg-[#EBF2F0] text-[#0E342D] font-semibold'
                        : 'text-[#18201E] hover:bg-[#F3F5F4]'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="pt-4 border-t border-[#D8DFDC] flex flex-col gap-2">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openOrderModal();
                  }}
                  className="w-full text-center px-4 py-3 text-sm font-semibold text-white bg-[#1B5E50] hover:bg-[#0E342D] rounded-lg flex items-center justify-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Pesan Lele (Ambil di Kolam)</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
