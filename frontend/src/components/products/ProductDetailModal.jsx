import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext.jsx';
import { X, Check, ShoppingBag, MapPin, AlertCircle, ShieldCheck } from 'lucide-react';

export const ProductDetailModal = () => {
  const { selectedProduct, setSelectedProduct, openOrderModal, settings } = useApp();

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleStartOrder = () => {
    const prod = selectedProduct;
    setSelectedProduct(null);
    openOrderModal(prod);
  };

  return (
    <AnimatePresence>
      {selectedProduct && (
        <motion.div
          key="product-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 overflow-y-auto"
        >
          {/* Modal Container */}
          <motion.div
            key="product-detail-dialog"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg max-w-lg sm:max-w-2xl lg:max-w-3xl w-full shadow-xl border border-[#D8DFDC] overflow-hidden my-auto max-h-[92vh] flex flex-col"
          >
        <div className="grid grid-cols-1 sm:grid-cols-12 flex-1 overflow-y-auto">
          {/* Left Column: Photo */}
          <div className="sm:col-span-5 relative bg-[#F3F5F4] min-h-[200px] sm:min-h-full overflow-hidden border-b sm:border-b-0 sm:border-r border-[#D8DFDC]">
            <img
              src={selectedProduct.image_url}
              alt={selectedProduct.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center absolute inset-0"
              onError={(e) => {
                e.target.src = '/assets/foto/Ikan_lele_segar_5b6a360e.jpg';
              }}
            />

            {/* Mobile close button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="sm:hidden absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0E342D]/80 hover:bg-[#0E342D] text-white flex items-center justify-center transition-colors z-10"
              aria-label="Tutup modal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Right Column: Details & Actions */}
          <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-[#1B5E50] bg-[#EBF2F0] px-2.5 py-0.5 rounded">
                    {selectedProduct.grade}
                  </span>
                  {selectedProduct.min_order && (
                    <span className="text-xs font-medium text-[#926411] bg-[#FBF5E6] border border-[#C58B2B]/30 px-2 py-0.5 rounded">
                      Min. {selectedProduct.min_order}
                    </span>
                  )}
                </div>

                <button
                  onClick={() => setSelectedProduct(null)}
                  className="hidden sm:flex w-7 h-7 rounded-lg bg-[#F3F5F4] hover:bg-[#D8DFDC]/60 text-[#52605C] hover:text-[#0E342D] items-center justify-center transition-colors cursor-pointer"
                  aria-label="Tutup modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <h2 className="text-lg font-bold text-[#0E342D] leading-snug">
                {selectedProduct.name}
              </h2>

              <div className="mt-1.5 flex items-baseline gap-1.5">
                <span className="text-xl font-extrabold text-[#0E342D] tabular-nums">
                  {formatRupiah(selectedProduct.price_per_kg)}
                </span>
                <span className="text-xs font-medium text-[#52605C]">/ kilogram</span>
              </div>
            </div>

            {/* Pickup Alert Banner */}
            <div className="bg-[#FBF5E6] border border-[#C58B2B]/30 border-l-4 border-l-[#C58B2B] rounded-r-lg p-3 text-xs space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-[#926411]">
                <AlertCircle className="w-3.5 h-3.5 text-[#C58B2B] shrink-0" />
                <span>Pengambilan Langsung di Kolam (Pickup Only)</span>
              </div>
              <p className="text-[11px] text-[#926411]/90 leading-normal pl-5">
                Pesanan LeleQu diambil langsung di lokasi kolam. Belum melayani pengiriman.
              </p>
              <div className="flex items-center gap-1 text-[11px] text-[#0E342D] font-medium pl-5 pt-0.5 truncate">
                <MapPin className="w-3 h-3 text-[#1B5E50] shrink-0" />
                <span className="truncate">{settings.pickup_address}</span>
              </div>
            </div>

            {/* Description Text */}
            <p className="text-xs sm:text-sm text-[#52605C] leading-relaxed">
              {selectedProduct.description}
            </p>

            {/* Quality Checklist */}
            {selectedProduct.characteristics && selectedProduct.characteristics.length > 0 && (
              <div className="bg-[#F3F5F4] p-3 rounded-lg border border-[#D8DFDC]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {selectedProduct.characteristics.slice(0, 4).map((char, idx) => (
                    <div key={idx} className="flex items-center gap-1.5 text-xs text-[#18201E]">
                      <Check className="w-3.5 h-3.5 text-[#1B5E50] shrink-0" />
                      <span className="truncate">{char}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="pt-1 space-y-2">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleStartOrder}
                  className="flex-1 py-2.5 px-4 rounded-lg bg-[#1B5E50] hover:bg-[#0E342D] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Pesan Lele (Pickup)</span>
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="py-2.5 px-4 rounded-lg border border-[#D8DFDC] text-[#18201E] text-xs sm:text-sm font-medium hover:bg-[#F3F5F4] transition-colors cursor-pointer"
                >
                  Tutup
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#52605C]">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1B5E50]" />
                <span>Penimbangan akurat saat diambil di kolam</span>
              </div>
            </div>
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
