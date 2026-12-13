import React from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { ScrollReveal } from '../../components/common/ScrollReveal.jsx';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ExternalLink,
  MessageCircle,
  ShieldCheck,
  Building,
} from 'lucide-react';

export const ContactPage = () => {
  const { settings } = useApp();

  return (
    <div className="bg-white pb-20 overflow-x-hidden">
      {/* 1. PAGE HEADER */}
      <section className="bg-[#F3F5F4] border-b border-[#D8DFDC] py-12 lg:py-14">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="w-10 h-0.5 bg-[#C58B2B]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E342D]">
            Hubungi Kantor & Kolam LeleQu
          </h1>
          <p className="text-sm sm:text-base text-[#52605C] max-w-2xl leading-relaxed">
            Punya pertanyaan mengenai ketersediaan lele segar, jadwal panen, atau konfirmasi
            jadwal pengambilan (pickup) langsung di kolam? Tim LeleQu siap melayani melalui WhatsApp resmi.
          </p>
        </ScrollReveal>
      </section>

      {/* 2. MAIN CONTACT SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct WhatsApp Contact Card */}
          <ScrollReveal direction="left" className="lg:col-span-7 bg-white rounded-lg p-6 sm:p-8 border border-[#D8DFDC] space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-[#0E342D] tracking-tight">
                Layanan Pelanggan via WhatsApp
              </h2>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Untuk menjaga respons yang cepat dan langsung terhubung dengan pengelola kolam,
                seluruh komunikasi dan pertanyaan dilakukan melalui WhatsApp resmi LeleQu.
              </p>
            </div>

            {/* WhatsApp CTA Block */}
            <div className="p-6 rounded-lg bg-[#F3F5F4] border border-[#D8DFDC] space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-lg bg-[#0E342D] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs text-[#52605C] font-medium block">
                    Nomor WhatsApp Resmi
                  </span>
                  <span className="text-lg sm:text-xl font-bold text-[#0E342D] tabular-nums">
                    {settings.phone_display}
                  </span>
                </div>
              </div>

              <p className="text-xs text-[#52605C] leading-relaxed">
                Klik tombol di bawah ini untuk memulai obrolan langsung di aplikasi WhatsApp Anda.
                Pesan akan terhubung dengan admin dan petugas operasional kolam.
              </p>

              <a
                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                  'Halo LeleQu, saya ingin menanyakan informasi pemesanan dan ketersediaan ikan lele.'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-5 rounded-lg bg-[#1B5E50] hover:bg-[#0E342D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors text-center"
              >
                <Phone className="w-4 h-4" />
                <span>Hubungi via WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#52605C]">
              <div className="flex items-center gap-2 p-3 rounded-lg bg-[#F3F5F4] border border-[#D8DFDC]">
                <ShieldCheck className="w-4 h-4 text-[#1B5E50] shrink-0" />
                <span>Respon cepat di jam kerja operasional</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg bg-[#F3F5F4] border border-[#D8DFDC]">
                <Clock className="w-4 h-4 text-[#C58B2B] shrink-0" />
                <span>Pelayanan 06:00 – 18:00 WIB</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Office & Farm Info */}
          <ScrollReveal direction="right" delay={0.08} className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-lg p-6 border border-[#D8DFDC] space-y-5">
              <h3 className="text-base font-bold text-[#0E342D] flex items-center gap-2">
                <Building className="w-4 h-4 text-[#1B5E50]" />
                <span>Lokasi & Operasional</span>
              </h3>

              <div className="space-y-3.5 text-xs">
                {/* Alamat Kolam & Penimbangan */}
                <div className="space-y-1 p-3.5 rounded-r-lg bg-[#FBF5E6] border border-[#C58B2B]/30 border-l-4 border-l-[#C58B2B]">
                  <span className="font-bold text-[#926411] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#C58B2B]" />
                    Titik Pengambilan / Penimbangan (Pickup Only)
                  </span>
                  <p className="text-[#926411]/90 leading-relaxed pl-5">
                    {settings.pickup_address}
                  </p>
                </div>

                {/* Email Resmi */}
                <div className="space-y-1 p-3.5 rounded-lg bg-[#F3F5F4] border border-[#D8DFDC]">
                  <span className="font-semibold text-[#0E342D] flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-[#1B5E50]" />
                    Email Resmi
                  </span>
                  <p className="text-[#52605C] pl-5">
                    {settings.email}
                  </p>
                </div>

                {/* Jam Operasional */}
                <div className="space-y-1 p-3.5 rounded-lg bg-[#F3F5F4] border border-[#D8DFDC]">
                  <span className="font-semibold text-[#0E342D] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#1B5E50]" />
                    Jadwal Operasional Kolam
                  </span>
                  <p className="text-[#18201E] font-medium pl-5">
                    Senin – Minggu: 06:00 – 18:00 WIB
                  </p>
                  <p className="text-[#52605C] pl-5">
                    Penimbangan & pengambilan sore mulai 15:30 WIB
                  </p>
                </div>
              </div>
            </div>

            {/* Google Maps link card */}
            <div className="bg-[#0E342D] text-white rounded-lg p-6 space-y-4">
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C58B2B]" />
                  <span>Peta Lokasi Budidaya LeleQu</span>
                </h4>
                <p className="text-xs text-white/75 pl-6">
                  Bobotsari, Purbalingga, Jawa Tengah
                </p>
              </div>
              <a
                href="https://maps.google.com/?q=Bobotsari+Purbalingga"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-lg bg-[#C58B2B] hover:bg-[#B07A22] text-xs font-bold text-[#0E342D] inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Buka Petunjuk Arah di Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
