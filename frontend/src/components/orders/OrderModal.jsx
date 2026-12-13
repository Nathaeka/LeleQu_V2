import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../../context/AppContext.jsx';
import {
  X,
  MapPin,
  Clock,
  CheckCircle2,
  Phone,
  Scale,
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
  AlertCircle,
} from 'lucide-react';

export const OrderModal = () => {
  const {
    isOrderModalOpen,
    closeOrderModal,
    orderProduct,
    products,
    addOrder,
    settings,
    showToast,
  } = useApp();

  // Form states
  const [selectedProductId, setSelectedProductId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [quantityKg, setQuantityKg] = useState(10);
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('16:00 WIB');
  const [notes, setNotes] = useState('');

  // Field validation states (Section F)
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Confirmation state
  const [createdOrder, setCreatedOrder] = useState(null);

  const todayStr = new Date().toISOString().split('T')[0];

  // Set default product and default pickup date
  useEffect(() => {
    if (orderProduct) {
      setSelectedProductId(orderProduct.id);
    } else if (products.length > 0 && !selectedProductId) {
      setSelectedProductId(products[0].id);
    }

    if (!pickupDate) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const dateStr = tomorrow.toISOString().split('T')[0];
      setPickupDate(dateStr);
    }

    // Reset created order and errors on modal open
    setCreatedOrder(null);
    setErrors({});
    setTouched({});
  }, [orderProduct, products, isOrderModalOpen]);

  const currentProduct =
    products.find((p) => String(p.id) === String(selectedProductId)) ||
    orderProduct ||
    products[0];

  const pricePerKg = currentProduct ? currentProduct.price_per_kg : 25000;
  const subtotal = (Number(quantityKg) || 0) * pricePerKg;

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);
  };

  const validate = () => {
    const errs = {};

    // 1. Customer Name
    const trimmedName = customerName.trim();
    if (!trimmedName) {
      errs.customerName = 'Nama pemesan wajib diisi.';
    } else if (trimmedName.length < 3) {
      errs.customerName = 'Nama pemesan minimal 3 karakter.';
    }

    // 2. WhatsApp Phone
    const cleanedPhone = customerPhone.replace(/[\s\-()]/g, '');
    const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;
    if (!customerPhone.trim()) {
      errs.customerPhone = 'Nomor WhatsApp wajib diisi.';
    } else if (!phoneRegex.test(cleanedPhone)) {
      errs.customerPhone =
        'Format nomor tidak valid (contoh: 081234567890 atau +6281234567890).';
    }

    // 3. Product Selection
    if (!currentProduct || !selectedProductId) {
      errs.product = 'Produk lele wajib dipilih.';
    }

    // 4. Quantity
    const qty = Number(quantityKg);
    if (!quantityKg || isNaN(qty) || qty <= 0) {
      errs.quantity = 'Jumlah pesanan harus lebih dari 0 kg.';
    }

    // 5. Pickup Date
    if (!pickupDate) {
      errs.pickupDate = 'Tanggal pengambilan wajib diisi.';
    } else if (pickupDate < todayStr) {
      errs.pickupDate = 'Tanggal pengambilan tidak boleh di masa lampau.';
    }

    // 6. Pickup Time
    if (!pickupTime) {
      errs.pickupTime = 'Jam pengambilan wajib dipilih.';
    }

    return errs;
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const validationErrors = validate();
    setErrors(validationErrors);
  };

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setTouched({
      customerName: true,
      customerPhone: true,
      product: true,
      quantity: true,
      pickupDate: true,
      pickupTime: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      showToast('Mohon lengkapi dan periksa kembali isian formulir.', 'error');
      return;
    }

    const orderResult = addOrder({
      customer_name: customerName.trim(),
      customer_phone: customerPhone.trim(),
      product_id: currentProduct.id,
      product_name: currentProduct.name,
      product_grade: currentProduct.grade,
      price_per_kg: currentProduct.price_per_kg,
      quantity_kg: Number(quantityKg),
      total_price: subtotal,
      pickup_date: pickupDate,
      pickup_time: pickupTime,
      notes: notes.trim(),
      pickup_location: settings.pickup_address,
    });

    setCreatedOrder(orderResult);
    showToast('Pesanan berhasil dibuat! Silakan konfirmasi via WhatsApp.', 'success');
  };

  const getWhatsAppUrl = () => {
    if (!createdOrder) return '#';
    const msg = encodeURIComponent(
      `Halo LeleQu, saya telah membuat pesanan melalui website:\n\n*Nomor Pesanan:* ${createdOrder.order_number}\n*Nama:* ${createdOrder.customer_name}\n*Nomor WA:* ${createdOrder.customer_phone}\n*Produk:* ${createdOrder.product_name}\n*Ukuran:* ${createdOrder.product_grade}\n*Jumlah:* ${createdOrder.quantity_kg} kg\n*Total:* ${formatRupiah(createdOrder.total_price)}\n*Rencana Ambil:* ${createdOrder.pickup_date} (${createdOrder.pickup_time})\n*Metode:* Pengambilan Langsung (Pickup Only)\n\nMohon konfirmasi kesiapan pesanan. Terima kasih!`
    );
    return `https://wa.me/${settings.whatsapp}?text=${msg}`;
  };

  return (
    <AnimatePresence>
      {isOrderModalOpen && (
        <motion.div
          key="order-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={closeOrderModal}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 overflow-y-auto"
        >
          <motion.div
            key="order-modal-dialog"
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-lg max-w-4xl lg:max-w-5xl w-full shadow-xl border border-[#D8DFDC] overflow-hidden my-auto max-h-[92vh] flex flex-col"
          >
        {/* Compact Header */}
        <div className="bg-[#0E342D] text-white px-5 py-3.5 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#1B5E50] text-[#C58B2B] flex items-center justify-center">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold">
                {createdOrder ? 'Pesanan Berhasil Disimpan' : 'Formulir Pemesanan Ikan Lele'}
              </h3>
              <p className="text-xs text-white/75">
                Sistem Pengambilan Langsung di Lokasi Kolam (Pickup Only)
              </p>
            </div>
          </div>

          <button
            onClick={closeOrderModal}
            className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Tutup formulir"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        {createdOrder ? (
          /* Confirmation Screen */
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 flex-1 overflow-y-auto">
            <div className="md:col-span-6 space-y-4 flex flex-col justify-between">
              <div className="space-y-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#EBF2F0] text-[#1B5E50] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#1B5E50]">
                      Terkirim ke Sistem Operasional
                    </span>
                    <h4 className="text-base sm:text-lg font-bold text-[#0E342D] tabular-nums">
                      Nomor: {createdOrder.order_number}
                    </h4>
                  </div>
                </div>

                <div className="bg-[#F3F5F4] p-4 rounded-lg border border-[#D8DFDC] text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-[#52605C]">Nama Pemesan</span>
                    <span className="font-semibold text-[#18201E]">{createdOrder.customer_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#52605C]">WhatsApp</span>
                    <span className="font-medium text-[#18201E] tabular-nums">{createdOrder.customer_phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#52605C]">Jadwal Ambil</span>
                    <span className="font-semibold text-[#0E342D] tabular-nums">
                      {createdOrder.pickup_date} ({createdOrder.pickup_time})
                    </span>
                  </div>
                  {createdOrder.notes && (
                    <div className="pt-1.5 border-t border-[#D8DFDC] text-xs text-[#52605C]">
                      <span className="block font-medium text-[#18201E]">Catatan:</span>
                      <span className="italic">"{createdOrder.notes}"</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-3.5 bg-[#FBF5E6] rounded-r-lg border-l-4 border-[#C58B2B] text-xs text-[#926411] flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-[#C58B2B] shrink-0 mt-0.5" />
                <p>
                  Pesanan akan disiapkan oleh petugas kolam menjelang jam pengambilan agar ikan tetap segar dan hidup.
                </p>
              </div>
            </div>

            <div className="md:col-span-6 bg-[#F3F5F4] p-5 rounded-lg border border-[#D8DFDC] flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="border-b border-[#D8DFDC] pb-3">
                  <span className="text-xs font-semibold text-[#52605C] block">
                    Ringkasan Pesanan
                  </span>
                  <p className="text-sm font-bold text-[#18201E] mt-0.5">
                    {createdOrder.product_name}
                  </p>
                  <div className="flex items-center justify-between text-xs text-[#52605C] mt-1">
                    <span>Ukuran: <strong className="text-[#18201E]">{createdOrder.product_grade}</strong></span>
                    <span className="font-bold text-[#0E342D] tabular-nums">{createdOrder.quantity_kg} kg</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm pt-1">
                  <span className="font-semibold text-[#18201E]">Total Pembayaran</span>
                  <span className="text-lg font-extrabold text-[#0E342D] tabular-nums">
                    {formatRupiah(createdOrder.total_price)}
                  </span>
                </div>

                <div className="p-3 rounded-lg bg-white border border-[#D8DFDC] text-xs space-y-1">
                  <span className="font-semibold text-[#0E342D] flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#1B5E50] shrink-0" />
                    Lokasi Pengambilan
                  </span>
                  <p className="text-[#52605C] leading-relaxed pl-5">
                    {createdOrder.pickup_location}
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#1B5E50] hover:bg-[#0E342D] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors text-center"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Konfirmasi via WhatsApp Sekarang</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={closeOrderModal}
                  className="w-full py-2 px-4 rounded-lg border border-[#D8DFDC] bg-white text-[#18201E] text-xs font-semibold hover:bg-[#F3F5F4] transition-colors cursor-pointer"
                >
                  Selesai & Tutup
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Input Form */
          <form
            onSubmit={handleSubmitOrder}
            noValidate
            className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto"
          >
            {/* Left Column */}
            <div className="lg:col-span-7 p-5 border-b lg:border-b-0 lg:border-r border-[#D8DFDC] flex flex-col justify-between space-y-4">
              {/* 1. Komoditas & Volume */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0E342D]">
                  <Scale className="w-3.5 h-3.5 text-[#C58B2B]" />
                  <span><span className="text-[#926411]">1.</span> Pilihan Produk & Jumlah</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                  <div className="sm:col-span-8">
                    <label htmlFor="modalProductSelect" className="block text-xs font-medium text-[#52605C] mb-1">
                      Pilihan Produk Ikan Lele <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="modalProductSelect"
                      value={selectedProductId}
                      onChange={(e) => {
                        setSelectedProductId(e.target.value);
                        if (errors.product) setErrors((prev) => ({ ...prev, product: null }));
                      }}
                      onBlur={() => handleBlur('product')}
                      className={`w-full px-3 py-2 rounded-lg border text-xs text-[#18201E] font-medium focus:outline-none bg-white transition-colors ${
                        errors.product && touched.product
                          ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                          : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                      }`}
                      aria-invalid={Boolean(errors.product && touched.product)}
                    >
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.name} ({formatRupiah(p.price_per_kg)}/kg)
                        </option>
                      ))}
                    </select>
                    {errors.product && touched.product && (
                      <p className="text-red-600 text-[11px] flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.product}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-4">
                    <label htmlFor="modalQuantityInput" className="block text-xs font-medium text-[#52605C] mb-1">
                      Kuantitas (Kg) <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="modalQuantityInput"
                        type="number"
                        min="1"
                        required
                        value={quantityKg}
                        onChange={(e) => {
                          setQuantityKg(e.target.value);
                          if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: null }));
                        }}
                        onBlur={() => handleBlur('quantity')}
                        className={`w-full pl-3 pr-9 py-2 rounded-lg border text-xs font-bold tabular-nums text-[#18201E] focus:outline-none transition-colors ${
                          errors.quantity && touched.quantity
                            ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                            : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                        }`}
                        aria-invalid={Boolean(errors.quantity && touched.quantity)}
                      />
                      <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#52605C] pointer-events-none">
                        kg
                      </span>
                    </div>
                    {errors.quantity && touched.quantity && (
                      <p className="text-red-600 text-[11px] flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.quantity}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Quick choices */}
                <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                  <span className="text-[11px] text-[#52605C]">Pilihan cepat:</span>
                  {[5, 10, 20, 25, 50].map((kg) => (
                    <button
                      key={kg}
                      type="button"
                      onClick={() => {
                        setQuantityKg(kg);
                        if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: null }));
                      }}
                      className={`px-2 py-0.5 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                        Number(quantityKg) === kg
                          ? 'bg-[#0E342D] text-white'
                          : 'bg-[#F3F5F4] text-[#52605C] hover:text-[#0E342D] border border-[#D8DFDC]'
                      }`}
                    >
                      {kg} kg
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Data Pemesan */}
              <div className="space-y-2.5 pt-3 border-t border-[#D8DFDC]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0E342D]">
                  <Phone className="w-3.5 h-3.5 text-[#C58B2B]" />
                  <span><span className="text-[#926411]">2.</span> Data Pemesan</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="modalCustomerName" className="block text-xs font-medium text-[#52605C] mb-1">
                      Nama Lengkap Pemesan <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="modalCustomerName"
                      type="text"
                      placeholder="Contoh: Pak Budi"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: null }));
                      }}
                      onBlur={() => handleBlur('customerName')}
                      className={`w-full px-3 py-2 rounded-lg border text-xs text-[#18201E] focus:outline-none transition-colors ${
                        errors.customerName && touched.customerName
                          ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                          : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                      }`}
                      aria-invalid={Boolean(errors.customerName && touched.customerName)}
                    />
                    {errors.customerName && touched.customerName && (
                      <p className="text-red-600 text-[11px] flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.customerName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="modalCustomerPhone" className="block text-xs font-medium text-[#52605C] mb-1">
                      Nomor WhatsApp Aktif <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="modalCustomerPhone"
                      type="tel"
                      placeholder="081234567890"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        if (errors.customerPhone) setErrors((prev) => ({ ...prev, customerPhone: null }));
                      }}
                      onBlur={() => handleBlur('customerPhone')}
                      className={`w-full px-3 py-2 rounded-lg border text-xs text-[#18201E] focus:outline-none tabular-nums transition-colors ${
                        errors.customerPhone && touched.customerPhone
                          ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                          : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                      }`}
                      aria-invalid={Boolean(errors.customerPhone && touched.customerPhone)}
                    />
                    {errors.customerPhone && touched.customerPhone && (
                      <p className="text-red-600 text-[11px] flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.customerPhone}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* 3. Jadwal Pengambilan */}
              <div className="space-y-2.5 pt-3 border-t border-[#D8DFDC]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#0E342D]">
                  <Clock className="w-3.5 h-3.5 text-[#C58B2B]" />
                  <span><span className="text-[#926411]">3.</span> Jadwal Pengambilan di Kolam</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label htmlFor="modalPickupDate" className="block text-xs font-medium text-[#52605C] mb-1">
                      Tanggal Pengambilan <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="modalPickupDate"
                      type="date"
                      min={todayStr}
                      value={pickupDate}
                      onChange={(e) => {
                        setPickupDate(e.target.value);
                        if (errors.pickupDate) setErrors((prev) => ({ ...prev, pickupDate: null }));
                      }}
                      onBlur={() => handleBlur('pickupDate')}
                      className={`w-full px-3 py-2 rounded-lg border text-xs text-[#18201E] focus:outline-none bg-white transition-colors ${
                        errors.pickupDate && touched.pickupDate
                          ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                          : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                      }`}
                      aria-invalid={Boolean(errors.pickupDate && touched.pickupDate)}
                    />
                    {errors.pickupDate && touched.pickupDate && (
                      <p className="text-red-600 text-[11px] flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.pickupDate}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="modalPickupTime" className="block text-xs font-medium text-[#52605C] mb-1">
                      Jam Pengambilan <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="modalPickupTime"
                      value={pickupTime}
                      onChange={(e) => {
                        setPickupTime(e.target.value);
                        if (errors.pickupTime) setErrors((prev) => ({ ...prev, pickupTime: null }));
                      }}
                      onBlur={() => handleBlur('pickupTime')}
                      className={`w-full px-3 py-2 rounded-lg border text-xs text-[#18201E] focus:outline-none bg-white transition-colors ${
                        errors.pickupTime && touched.pickupTime
                          ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                          : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                      }`}
                      aria-invalid={Boolean(errors.pickupTime && touched.pickupTime)}
                    >
                      <option value="08:30 WIB">Pagi: 08:30 WIB</option>
                      <option value="10:00 WIB">Pagi: 10:00 WIB</option>
                      <option value="13:30 WIB">Siang: 13:30 WIB</option>
                      <option value="15:30 WIB">Sore: 15:30 WIB (Waktu Panen Ideal)</option>
                      <option value="16:00 WIB">Sore: 16:00 WIB (Waktu Panen Ideal)</option>
                      <option value="16:30 WIB">Sore: 16:30 WIB (Waktu Panen Ideal)</option>
                      <option value="17:00 WIB">Sore: 17:00 WIB</option>
                    </select>
                    {errors.pickupTime && touched.pickupTime && (
                      <p className="text-red-600 text-[11px] flex items-center gap-1 mt-0.5">
                        <AlertCircle className="w-3 h-3 shrink-0" />
                        <span>{errors.pickupTime}</span>
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* 4. Catatan Opsional */}
              <div className="pt-3 border-t border-[#D8DFDC]">
                <label htmlFor="modalNotes" className="block text-xs font-medium text-[#52605C] mb-1">
                  Catatan Tambahan untuk Petugas Kolam (Opsional)
                </label>
                <input
                  id="modalNotes"
                  type="text"
                  placeholder="Contoh: Disiangi bersih / minta lele yang lincah siap olah..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#D8DFDC] text-xs text-[#18201E] focus:border-[#1B5E50] focus:outline-none"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-5 p-5 bg-[#F3F5F4] flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                {/* Product Snapshot */}
                <div className="bg-white p-3 rounded-lg border border-[#D8DFDC] flex items-center gap-3">
                  <div className="w-14 h-14 rounded-md overflow-hidden bg-[#F3F5F4] border border-[#D8DFDC] shrink-0">
                    <img
                      src={currentProduct?.image_url}
                      alt={currentProduct?.name || 'Ikan lele'}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/assets/foto/Ikan_lele_segar_5b6a360e.jpg';
                      }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="inline-block text-[11px] font-semibold text-[#926411] bg-[#FBF5E6] border border-[#C58B2B]/30 px-2 py-0.5 rounded">
                      Ukuran: {currentProduct?.grade}
                    </span>
                    <h5 className="text-xs font-bold text-[#18201E] truncate mt-0.5">
                      {currentProduct?.name}
                    </h5>
                    <span className="text-xs font-bold text-[#0E342D] tabular-nums">
                      {formatRupiah(pricePerKg)} / kg
                    </span>
                  </div>
                </div>

                {/* Pickup Location Info */}
                <div className="p-3 rounded-r-lg bg-[#FBF5E6] border border-[#C58B2B]/30 border-l-4 border-l-[#C58B2B] text-xs space-y-1">
                  <span className="font-bold text-[#926411] flex items-center gap-1.5 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-[#C58B2B] shrink-0" />
                    Titik Pengambilan (Pickup Only)
                  </span>
                  <p className="text-[11px] text-[#926411]/90 leading-relaxed pl-5">
                    {settings.pickup_address}
                  </p>
                </div>

                {/* Price Breakdown */}
                <div className="p-3.5 rounded-lg bg-white border border-[#D8DFDC] space-y-2">
                  <span className="text-xs font-bold text-[#0E342D] block">
                    Ringkasan Biaya
                  </span>
                  <div className="flex items-center justify-between text-xs text-[#52605C]">
                    <span>Harga Satuan</span>
                    <span className="font-medium text-[#18201E] tabular-nums">{formatRupiah(pricePerKg)} / kg</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#52605C]">
                    <span>Kuantitas Pesanan</span>
                    <span className="font-semibold text-[#0E342D] tabular-nums">{Number(quantityKg) || 0} kg</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-[#52605C]">
                    <span>Biaya Pengambilan</span>
                    <span className="font-semibold text-[#1B5E50]">Rp 0 (Ambil di Kolam)</span>
                  </div>
                  <div className="pt-2 border-t border-[#D8DFDC] flex items-center justify-between">
                    <span className="text-xs font-bold text-[#18201E]">Estimasi Total</span>
                    <span className="text-base sm:text-lg font-extrabold text-[#0E342D] tabular-nums">
                      {formatRupiah(subtotal)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#1B5E50] hover:bg-[#0E342D] text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Kirim Pesanan Sekarang</span>
                </button>

                <button
                  type="button"
                  onClick={closeOrderModal}
                  className="w-full py-2 px-3 rounded-lg border border-[#D8DFDC] bg-white text-[#52605C] hover:text-[#18201E] text-xs font-medium hover:bg-[#F3F5F4] transition-colors cursor-pointer"
                >
                  Batal
                </button>

                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#52605C] pt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#1B5E50]" />
                  <span>Diteruskan langsung ke sistem operasional LeleQu</span>
                </div>
              </div>
            </div>
          </form>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
