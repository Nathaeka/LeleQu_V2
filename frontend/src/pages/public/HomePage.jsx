import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext.jsx';
import { ProductCard } from '../../components/products/ProductCard.jsx';
import { ArticleCard } from '../../components/articles/ArticleCard.jsx';
import { ScrollReveal } from '../../components/common/ScrollReveal.jsx';
import { FallingCatfishAnimation } from '../../components/animations/FallingCatfishAnimation.jsx';
import {
  ArrowRight,
  ShieldCheck,
  Droplets,
  Activity,
  CheckCircle2,
  Fish,
  ShoppingBag,
  MapPin,
  Clock,
} from 'lucide-react';

export const HomePage = () => {
  const { products, articles, settings, openOrderModal } = useApp();
  const navigate = useNavigate();

  // Featured 3 products
  const featuredProducts = products.slice(0, 3);
  // Latest 3 published articles
  const latestArticles = articles.filter((a) => a.status === 'published').slice(0, 3);

  const handleSelectArticle = (art) => {
    navigate(`/articles/${art.slug}`);
  };

  return (
    <div className="bg-white">
      {/* 1. HERO SECTION — Asymmetric Split */}
      <section className="bg-white border-b border-[#D8DFDC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-6"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#0E342D] leading-[1.15]">
                Ikan Lele Segar Langsung dari Kolam Budidaya
              </h1>

              <p className="text-base text-[#52605C] leading-relaxed max-w-xl">
                LeleQu menyediakan ikan lele konsumsi, frozen, hingga fillet dengan pengelolaan
                air terkontrol dan pemberokan 24 jam. Melayani kebutuhan warung pecel lele,
                katering, maupun pembelian rumah tangga.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => openOrderModal()}
                  className="px-5 py-3 rounded-lg bg-[#1B5E50] hover:bg-[#0E342D] text-white font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Pesan Lele (Ambil di Kolam)</span>
                </motion.button>
                <Link
                  to="/products"
                  className="px-5 py-3 rounded-lg bg-white hover:bg-[#F3F5F4] text-[#0E342D] font-semibold text-sm border border-[#D8DFDC] transition-colors"
                >
                  Lihat Katalog & Harga
                </Link>
              </div>

              <div className="pt-6 border-t border-[#D8DFDC] grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#1B5E50] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#18201E]">Lokasi Pengambilan</div>
                    <div className="text-xs text-[#52605C]">Kolam LeleQu, Bobotsari, Purbalingga</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#1B5E50] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-semibold text-[#18201E]">Standar Pemberokan</div>
                    <div className="text-xs text-[#52605C]">Air mengalir 24 jam, bebas bau lumpur</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.48, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="aspect-4/3 rounded-lg overflow-hidden border border-[#D8DFDC] bg-[#F3F5F4]">
                <img
                  src="/assets/foto/kolam_lele_8e878a5c.jpeg"
                  alt="Kolam Budidaya LeleQu"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. OPERATIONAL METRICS & FALLING CATFISH SECTION */}
      <section className="bg-[#0E342D] text-white border-b border-[#1B5E50]/40 py-16 lg:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Left: Falling Catfish into Woven Basket Animation */}
            <div className="lg:col-span-7">
              <FallingCatfishAnimation className="shadow-lg" />
            </div>

            {/* Right: Vertical Metrics Stack (Scroll-reveal from left, once) */}
            <div className="lg:col-span-5 divide-y divide-white/15">
              {[
                {
                  value: settings.stat_ponds,
                  label: 'Kolam Aktif',
                  desc: 'Kualitas air dan kebersihan terpantau rutin',
                },
                {
                  value: settings.stat_harvest,
                  label: 'Kapasitas Panen Bulanan',
                  desc: 'Pasokan stabil untuk rumah makan dan keluarga',
                },
                {
                  value: settings.stat_orders,
                  label: 'Pesanan Terlayani',
                  desc: 'Mitra warung pecel lele dan usaha katering',
                },
                {
                  value: settings.stat_quality,
                  label: 'Higienis & Segar',
                  desc: 'Ikan hidup bugar ditimbang langsung di depan pembeli',
                },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08, ease: 'easeOut' }}
                  className="py-5 first:pt-0 space-y-1"
                >
                  <div className="w-6 h-0.5 bg-[#C58B2B] mb-2" />
                  <div className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-sm font-semibold text-[#A8CEC3]">
                    {stat.label}
                  </div>
                  <p className="text-xs text-white/75 leading-relaxed">
                    {stat.desc}
                  </p>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -32 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: 0.35, ease: 'easeOut' }}
                className="pt-6"
              >
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 hover:bg-white/10 text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span>Pelajari Profil LeleQu</span>
                  <ArrowRight className="w-4 h-4 text-[#C58B2B]" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section className="bg-white py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E342D] tracking-tight">
                Produk Ikan Lele Segar & Olahan
              </h2>
              <p className="text-sm sm:text-base text-[#52605C]">
                Pilihan ukuran sortir untuk kebutuhan konsumsi harian, kemasan frozen vacuum, hingga fillet tanpa duri.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B5E50] hover:text-[#0E342D] transition-colors shrink-0"
            >
              <span>Lihat semua produk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((prod, idx) => (
              <ScrollReveal key={prod.id} direction="up" delay={idx * 0.08}>
                <ProductCard product={prod} />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PICKUP ONLY FLOW SECTION */}
      <section className="bg-[#F3F5F4] border-y border-[#D8DFDC] py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <ScrollReveal direction="left" className="lg:col-span-4 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E342D] tracking-tight">
                Ketentuan Ambil di Tempat (Pickup Only)
              </h2>
              <div className="p-3.5 rounded-r-lg bg-[#FBF5E6] border-l-4 border-[#C58B2B] text-sm text-[#926411] leading-relaxed">
                Seluruh pesanan LeleQu diambil langsung di lokasi kolam kami. Saat ini kami belum menyediakan layanan pengantaran guna memastikan kondisi ikan tetap segar dan timbangan transparan.
              </div>
              <div className="pt-2">
                <button
                  onClick={() => openOrderModal()}
                  className="px-5 py-2.5 bg-[#1B5E50] hover:bg-[#0E342D] text-white text-sm font-semibold rounded-lg inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Buat Pesanan Sekarang</span>
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal
              direction="right"
              delay={0.08}
              className="lg:col-span-8 bg-white rounded-lg border border-[#D8DFDC] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#D8DFDC]"
            >
              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0E342D]">
                  <Clock className="w-4 h-4 text-[#C58B2B]" />
                  <span><span className="text-[#926411]">1.</span> Tentukan Jadwal</span>
                </div>
                <p className="text-sm text-[#52605C] leading-relaxed">
                  Pilih produk, jumlah kilogram, serta tanggal dan perkiraan jam pengambilan melalui formulir pemesanan.
                </p>
              </div>

              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0E342D]">
                  <ShieldCheck className="w-4 h-4 text-[#C58B2B]" />
                  <span><span className="text-[#926411]">2.</span> Persiapan di Kolam</span>
                </div>
                <p className="text-sm text-[#52605C] leading-relaxed">
                  Tim kolam menyiapkan ikan segar hidup dari bak pemberokan atau kemasan frozen sesuai pesanan Anda.
                </p>
              </div>

              <div className="p-6 space-y-2.5">
                <div className="flex items-center gap-2 text-sm font-bold text-[#0E342D]">
                  <MapPin className="w-4 h-4 text-[#C58B2B]" />
                  <span><span className="text-[#926411]">3.</span> Timbang & Ambil</span>
                </div>
                <p className="text-sm text-[#52605C] leading-relaxed">
                  Proses penimbangan dilakukan langsung di hadapan Anda di area kolam LeleQu Bobotsari.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 5. ABOUT & QUALITY STANDARDS SECTION */}
      <section className="bg-white py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <ScrollReveal direction="left" className="lg:col-span-5">
              <div className="aspect-4/3 rounded-lg overflow-hidden border border-[#D8DFDC] bg-[#F3F5F4]">
                <img
                  src="/assets/foto/kolam_lele_tok_18245844.jpeg"
                  alt="Fasilitas Kolam LeleQu"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.08} className="lg:col-span-7 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E342D] tracking-tight">
                Pengelolaan Budidaya Terukur untuk Kepastian Mutu
              </h2>

              <p className="text-sm sm:text-base text-[#52605C] leading-relaxed">
                LeleQu hadir untuk memberikan kepastian pasokan bagi pelaku usaha kuliner dan
                konsumen rumah tangga. Kami menerapkan pemilahan ukuran secara berkala agar laju
                pertumbuhan ikan seragam, daya tahan terjaga, dan daging tetap padat saat diolah.
              </p>

              <p className="text-sm sm:text-base text-[#52605C] leading-relaxed">
                Sebelum diserahkan kepada pembeli, seluruh ikan melalui tahapan karantina dan
                pemberokan dengan air bersih mengalir. Langkah ini memastikan rasa daging gurih
                alami dan bebas dari aroma lumpur.
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B5E50] hover:text-[#0E342D] transition-colors"
                >
                  <span>Pelajari profil lengkap LeleQu</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Quality Specifications Grid */}
          <div className="mt-14 pt-12 border-t border-[#D8DFDC] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ScrollReveal direction="up" delay={0} className="space-y-2">
              <div className="flex items-center gap-2 text-[#0E342D]">
                <Droplets className="w-4 h-4 text-[#1B5E50]" />
                <h3 className="text-sm font-bold">Bebas Bau Lumpur</h3>
              </div>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Pemberokan air bersih mengalir membersihkan saluran pencernaan lele sebelum penimbangan.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.07} className="space-y-2">
              <div className="flex items-center gap-2 text-[#0E342D]">
                <Activity className="w-4 h-4 text-[#1B5E50]" />
                <h3 className="text-sm font-bold">Pakan Bernutrisi</h3>
              </div>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Pemberian pelet berprotein tinggi secara terjadwal menghasilkan daging padat dan tidak lembek.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.14} className="space-y-2">
              <div className="flex items-center gap-2 text-[#0E342D]">
                <Fish className="w-4 h-4 text-[#1B5E50]" />
                <h3 className="text-sm font-bold">Ukuran Seragam</h3>
              </div>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Sortir ukuran presisi memudahkan perhitungan porsi bagi warung pecel lele dan usaha kuliner.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="up" delay={0.21} className="space-y-2">
              <div className="flex items-center gap-2 text-[#0E342D]">
                <MapPin className="w-4 h-4 text-[#1B5E50]" />
                <h3 className="text-sm font-bold">Timbang Transparan</h3>
              </div>
              <p className="text-sm text-[#52605C] leading-relaxed">
                Pengambilan langsung di lokasi memungkinkan Anda memeriksa kondisi ikan saat ditimbang.
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6. ARTICLES PREVIEW SECTION */}
      <section className="bg-[#F3F5F4] border-t border-[#D8DFDC] py-16 lg:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal direction="up" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0E342D] tracking-tight">
                Artikel Perikanan Air Tawar
              </h2>
              <p className="text-sm sm:text-base text-[#52605C]">
                Catatan praktis seputar pengelolaan kolam, kualitas air, manajemen pakan, dan penanganan panen.
              </p>
            </div>

            <Link
              to="/articles"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B5E50] hover:text-[#0E342D] transition-colors shrink-0"
            >
              <span>Lihat semua artikel</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map((art, idx) => (
              <ScrollReveal key={art.id} direction="up" delay={idx * 0.08}>
                <ArticleCard
                  article={art}
                  onSelect={handleSelectArticle}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ORDER CTA BAND */}
      <section className="bg-white border-t border-[#D8DFDC] py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal
            direction="up"
            className="rounded-lg bg-[#0E342D] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
          >
            <div className="space-y-3 max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Siap Memesan Pasokan Lele untuk Usaha atau Rumah Tangga?
              </h2>
              <p className="text-sm sm:text-base text-white/80 leading-relaxed">
                Jadwalkan pengambilan Anda sekarang dan timbang ikan lele segar langsung di kolam LeleQu Bobotsari.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                onClick={() => openOrderModal()}
                className="px-5 py-3 rounded-lg bg-[#C58B2B] hover:bg-[#B07A22] text-[#0E342D] font-bold text-sm flex items-center gap-2 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Formulir Pesan Lele</span>
              </button>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-lg bg-transparent hover:bg-white/10 text-white font-semibold text-sm border border-white/25 transition-colors"
              >
                Lokasi & Kontak
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
