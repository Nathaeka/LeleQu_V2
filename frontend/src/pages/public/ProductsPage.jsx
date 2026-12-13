import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { useApp } from '../../context/AppContext.jsx';
import { ProductCard } from '../../components/products/ProductCard.jsx';
import { ScrollReveal } from '../../components/common/ScrollReveal.jsx';
import {
  Search,
  Filter,
  RefreshCw,
  ShoppingBag,
  MapPin,
  AlertCircle,
  Fish,
} from 'lucide-react';

export const ProductsPage = () => {
  const {
    products,
    loadingProducts,
    errorProducts,
    fetchProducts,
    settings,
    openOrderModal,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('all');

  const gradeOptions = [
    { label: 'Semua Produk', value: 'all' },
    { label: 'Konsumsi (8-10)', value: 'Konsumsi' },
    { label: 'Super Jumbo (6-8)', value: 'Super' },
    { label: 'Frozen Siap Masak', value: 'Frozen' },
    { label: 'Fillet / Olahan', value: 'Fillet' },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search
      const matchesSearch =
        (p.name && p.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (p.grade && p.grade.toLowerCase().includes(searchQuery.toLowerCase()));

      // Grade
      const matchesGrade =
        selectedGrade === 'all'
          ? true
          : selectedGrade === 'Fillet'
          ? (p.grade && (p.grade.toLowerCase().includes('fillet') || p.grade.toLowerCase().includes('olahan')))
          : (p.grade && p.grade.toLowerCase().includes(selectedGrade.toLowerCase()));

      return matchesSearch && matchesGrade;
    });
  }, [products, searchQuery, selectedGrade]);

  const handleReset = () => {
    setSearchQuery('');
    setSelectedGrade('all');
  };

  return (
    <div className="bg-white pb-20 overflow-x-hidden">
      {/* 1. PAGE HEADER */}
      <section className="bg-[#F3F5F4] border-b border-[#D8DFDC] py-12 lg:py-14">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="w-10 h-0.5 bg-[#C58B2B]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E342D]">
            Produk Ikan Lele Segar & Olahan
          </h1>
          <p className="text-sm sm:text-base text-[#52605C] max-w-2xl leading-relaxed">
            Dipanen dari kolam budidaya yang terkelola bersih. Berbagai pilihan ukuran
            lele segar, lele frozen vacuum pack higienis, dan fillet murni tanpa duri.
          </p>
        </ScrollReveal>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* 2. PICKUP ONLY MANDATORY BANNER */}
        <section>
          <ScrollReveal direction="left" delay={0.05}>
            <div className="bg-[#FBF5E6] border border-[#C58B2B]/30 border-l-4 border-l-[#C58B2B] rounded-lg p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#C58B2B] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="text-sm font-bold text-[#926411] block">
                  Sistem Pengambilan: Pickup Only (Ambil Langsung di Lokasi Usaha)
                </span>
                <p className="text-xs text-[#926411]/90 leading-relaxed">
                  Pesanan LeleQu hanya dapat diambil langsung di lokasi kolam. Saat ini kami belum menyediakan layanan pengiriman.
                </p>
                <div className="flex items-center gap-1.5 text-xs text-[#0E342D] font-medium pt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#1B5E50] shrink-0" />
                  <span>{settings.pickup_address}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => openOrderModal()}
              className="px-5 py-2.5 bg-[#1B5E50] hover:bg-[#0E342D] text-white text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-colors shrink-0 self-stretch sm:self-auto justify-center cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Formulir Pesan Lele</span>
            </button>
            </div>
          </ScrollReveal>
        </section>

        {/* 3. LOADING STATE */}
        {loadingProducts && (
          <section>
            <div className="p-12 text-center bg-white rounded-lg border border-[#D8DFDC] space-y-4">
              <RefreshCw className="w-7 h-7 text-[#1B5E50] animate-spin mx-auto" />
              <div className="space-y-1">
                <h3 className="text-base font-bold text-[#18201E]">Memuat Katalog Produk...</h3>
                <p className="text-xs text-[#52605C]">
                  Mengambil data komoditas ikan lele dari server LeleQu.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* 4. ERROR STATE */}
        {!loadingProducts && errorProducts && (
          <section>
            <div className="p-8 sm:p-10 text-center bg-red-50/70 border border-red-200 rounded-lg space-y-4 max-w-xl mx-auto">
              <div className="w-11 h-11 rounded-lg bg-red-100 text-red-600 flex items-center justify-center mx-auto">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-red-900">Gagal Mengambil Data Produk</h3>
                <p className="text-xs text-red-700 leading-relaxed">
                  Terjadi kendala jaringan: {errorProducts}.
                </p>
              </div>
              <button
                onClick={fetchProducts}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B5E50] hover:bg-[#0E342D] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Muat Ulang Katalog</span>
              </button>
            </div>
          </section>
        )}

        {/* 5. SEARCH & FILTER TOOLBAR */}
        {!loadingProducts && !errorProducts && (
          <section>
            <ScrollReveal direction="up" delay={0.08} className="bg-[#F3F5F4] p-5 rounded-lg border border-[#D8DFDC] space-y-4">
              {/* Search input */}
              <div className="relative w-full">
                <Search className="w-4 h-4 text-[#52605C] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari lele konsumsi, super jumbo, fillet, atau frozen..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-16 py-2.5 rounded-lg bg-white border border-[#D8DFDC] text-sm text-[#18201E] placeholder:text-[#52605C] focus:outline-none focus:border-[#1B5E50] transition-colors"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-medium text-[#52605C] hover:text-[#18201E] cursor-pointer"
                  >
                    Hapus
                  </button>
                )}
              </div>

              {/* Grade filter chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-xs font-semibold text-[#52605C] mr-1 shrink-0 flex items-center gap-1.5">
                  <Filter className="w-3.5 h-3.5" />
                  <span>Kategori:</span>
                </span>
                {gradeOptions.map((g) => {
                  const active = selectedGrade === g.value;
                  return (
                    <button
                      key={g.value}
                      onClick={() => setSelectedGrade(g.value)}
                      className={`relative px-3.5 py-1.5 text-xs rounded-lg font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'text-white font-semibold'
                          : 'bg-white text-[#52605C] hover:text-[#0E342D] border border-[#D8DFDC]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="productGradeFilter"
                          transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                          className="absolute inset-0 bg-[#0E342D] rounded-lg"
                        />
                      )}
                      <span className="relative z-10">{g.label}</span>
                    </button>
                  );
                })}
              </div>
            </ScrollReveal>
          </section>
        )}

        {/* 6. PRODUCTS GRID / EMPTY STATE */}
        {!loadingProducts && !errorProducts && (
          <section>
            {filteredProducts.length === 0 ? (
              <ScrollReveal direction="fade" className="bg-white rounded-lg p-12 text-center border border-[#D8DFDC] space-y-4 max-w-lg mx-auto">
                <div className="w-11 h-11 rounded-lg bg-[#F3F5F4] text-[#52605C] flex items-center justify-center mx-auto">
                  <Fish className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-[#18201E]">
                  Tidak Ada Produk yang Sesuai
                </h3>
                <p className="text-xs text-[#52605C]">
                  Coba sesuaikan kata kunci pencarian atau ubah filter kategori produk.
                </p>
                <button
                  onClick={handleReset}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold bg-[#1B5E50] text-white rounded-lg hover:bg-[#0E342D] transition-colors cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Reset Semua Filter</span>
                </button>
              </ScrollReveal>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((prod, idx) => (
                  <ScrollReveal key={prod.id} direction="up" delay={(idx % 3) * 0.07}>
                    <ProductCard product={prod} />
                  </ScrollReveal>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};
