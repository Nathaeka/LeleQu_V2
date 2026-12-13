import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext.jsx';
import { ScrollReveal } from '../common/ScrollReveal.jsx';
import { MapPin, Phone, Mail, Instagram, Facebook, AlertCircle } from 'lucide-react';

export const Footer = () => {
  const { settings } = useApp();

  return (
    <footer className="bg-[#0E342D] text-white pt-16 pb-10 border-t border-[#1B5E50]/40 overflow-hidden">
      <ScrollReveal direction="up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/15">
          {/* Brand & Story */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#1B5E50] flex items-center justify-center p-1.5 overflow-hidden">
                <img
                  src="/assets/foto/logo_lele2_58eae7d6.png"
                  alt="Logo LeleQu"
                  className="w-6 h-6 object-contain brightness-0 invert"
                />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                LeleQu
              </span>
            </div>
            <p className="text-sm text-[#A8CEC3] font-medium">
              {settings.tagline}
            </p>
            <p className="text-sm text-white/75 leading-relaxed max-w-md">
              {settings.description}
            </p>

            {/* Pickup Notice */}
            <div className="p-3.5 rounded-lg bg-white/5 border border-white/10 border-l-4 border-l-[#C58B2B] text-xs text-white/85 flex items-start gap-2.5 max-w-md">
              <AlertCircle className="w-4 h-4 text-[#C58B2B] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-white">Pengambilan di Tempat (Pickup Only):</strong> Seluruh pesanan ditimbang dan diambil langsung di lokasi kolam sesuai jadwal.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={`https://wa.me/${settings.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1B5E50] flex items-center justify-center text-white transition-colors"
                title="WhatsApp"
                aria-label="WhatsApp LeleQu"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1B5E50] flex items-center justify-center text-white transition-colors"
                title="Instagram"
                aria-label="Instagram LeleQu"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#1B5E50] flex items-center justify-center text-white transition-colors"
                title="Facebook"
                aria-label="Facebook LeleQu"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Produk Ikan
                </Link>
              </li>
              <li>
                <Link to="/articles" className="hover:text-white transition-colors">
                  Artikel Edukasi
                </Link>
              </li>
              <li>
                <Link to="/order" className="hover:text-white transition-colors">
                  Pemesanan
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Hubungi Kami
                </Link>
              </li>
            </ul>
          </div>

          {/* Produk Utama */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">
              Produk Utama
            </h4>
            <ul className="space-y-2.5 text-sm text-white/75">
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Lele Segar Konsumsi (8-10)
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Lele Jumbo Super (6-8)
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Lele Frozen Siap Masak
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white transition-colors">
                  Fillet Lele Tanpa Duri
                </Link>
              </li>
            </ul>
          </div>

          {/* Kontak & Lokasi Pengambilan */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold text-white">
              Lokasi Kolam & Kontak
            </h4>
            <ul className="space-y-3 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#A8CEC3] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {settings.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#A8CEC3] shrink-0" />
                <span>{settings.phone_display}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#A8CEC3] shrink-0" />
                <span>{settings.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>© {new Date().getFullYear()} LeleQu Indonesia. Seluruh hak cipta dilindungi.</p>
          <span>Budidaya & Pasokan Ikan Lele Segar</span>
        </div>
      </ScrollReveal>
    </footer>
  );
};
