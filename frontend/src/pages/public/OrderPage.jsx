import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { ScrollReveal } from '../../components/common/ScrollReveal.jsx';
import {
  MapPin,
  Clock,
  Phone,
  Scale,
  ShoppingBag,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Calendar,
} from 'lucide-react';

export const OrderPage = () => {
  const { products, addOrder, settings, showToast, orderProduct } = useApp();

  const [selectedProductId, setSelectedProductId] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [quantityKg, setQuantityKg] = useState(10);
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('16:00 WIB');
  const [notes, setNotes] = useState('');

  // Field errors state for frontend validation (Section F)
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [createdOrder, setCreatedOrder] = useState(null);

  // Today's date in YYYY-MM-DD for min date
  const todayStr = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (orderProduct) {
      setSelectedProductId(orderProduct.id);
    } else if (products.length > 0 && !selectedProductId) {
      setSelectedProductId(products[0].id);
    }

    if (!pickupDate) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      setPickupDate(tomorrow.toISOString().split('T')[0]);
    }
  }, [orderProduct, products, selectedProductId, pickupDate]);

  const currentProduct =
    products.find((p) => String(p.id) === String(selectedProductId)) || products[0];

  const pricePerKg = currentProduct ? currentProduct.price_per_kg : 25000;
  const subtotal = (quantityKg || 0) * pricePerKg;

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val || 0);
  };

  // Validation function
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
        'Format nomor tidak valid. Gunakan format Indonesia (contoh: 081234567890 atau +6281234567890).';
    }

    // 3. Product Selection
    if (!currentProduct || !selectedProductId) {
      errs.product = 'Produk lele wajib dipilih.';
    }

    // 4. Quantity
    const qty = Number(quantityKg);
    if (!quantityKg || isNaN(qty) || qty <= 0) {
      errs.quantity = 'Jumlah pesanan harus berupa angka lebih dari 0 kg.';
    } else if (qty > 1000) {
      errs.quantity = 'Untuk pesanan di atas 1.000 kg, silakan hubungi langsung via WhatsApp.';
    }

    // 5. Pickup Date
    if (!pickupDate) {
      errs.pickupDate = 'Tanggal pengambilan di kolam wajib diisi.';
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

  const handleSubmit = (e) => {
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
      showToast('Mohon perbaiki isian formulir yang belum sesuai.', 'error');
      return;
    }

    // Process order simulation (frontend UTS)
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
      `Halo LeleQu, saya telah membuat pesanan melalui website:\n\n*Nomor Pesanan:* ${createdOrder.order_number}\n*Nama:* ${createdOrder.customer_name}\n*Nomor WA:* ${createdOrder.customer_phone}\n*Produk:* ${createdOrder.product_name}\n*Ukuran:* ${createdOrder.product_grade}\n*Jumlah:* ${createdOrder.quantity_kg} kg\n*Total:* ${formatRupiah(createdOrder.total_price)}\n*Rencana Ambil:* ${createdOrder.pickup_date} (${createdOrder.pickup_time})\n*Metode:* Pengambilan Langsung (Pickup Only)\n\nMohon konfirmasi kesiapan pesanan di kolam. Terima kasih!`
    );
    return `https://wa.me/${settings.whatsapp}?text=${msg}`;
  };

  return (
    <div className="bg-white pb-20 overflow-x-hidden">
      {/* 1. PAGE HEADER */}
      <section className="bg-[#F3F5F4] border-b border-[#D8DFDC] py-12 lg:py-14">
        <ScrollReveal direction="up" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <div className="w-10 h-0.5 bg-[#C58B2B]" />
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0E342D]">
            Formulir Pemesanan Ikan Lele
          </h1>
          <p className="text-sm sm:text-base text-[#52605C] max-w-2xl leading-relaxed">
            Pesan ikan lele segar siap panen langsung dari kolam LeleQu. Seluruh pesanan disiapkan
            segar untuk diambil langsung di fasilitas budidaya kami (Pickup Only).
          </p>
        </ScrollReveal>
      </section>

      {/* 2. WIDE HORIZONTAL FORM CONTAINER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <ScrollReveal direction="up" delay={0.06} className="bg-white rounded-lg border border-[#D8DFDC] overflow-hidden">
          {createdOrder ? (
            /* Confirmation Screen */
            <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-6 space-y-5">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-lg bg-[#EBF2F0] text-[#1B5E50] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold text-[#1B5E50]">
                      Pesanan Berhasil Disimpan
                    </span>
                    <h3 className="text-xl font-bold text-[#0E342D] tabular-nums">
                      Kode: {createdOrder.order_number}
                    </h3>
                  </div>
                </div>

                <div className="bg-[#F3F5F4] p-4 rounded-lg border border-[#D8DFDC] text-xs space-y-2.5">
                  <div className="flex justify-between">
                    <span className="text-[#52605C]">Pemesan</span>
                    <span className="font-semibold text-[#18201E]">{createdOrder.customer_name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#52605C]">Nomor WhatsApp</span>
                    <span className="font-medium text-[#18201E] tabular-nums">{createdOrder.customer_phone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#52605C]">Jadwal Pengambilan</span>
                    <span className="font-semibold text-[#0E342D] tabular-nums">
                      {createdOrder.pickup_date} ({createdOrder.pickup_time})
                    </span>
                  </div>
                  {createdOrder.notes && (
                    <div className="pt-2 border-t border-[#D8DFDC] text-xs text-[#52605C]">
                      <span className="block font-medium text-[#18201E]">Catatan Petugas:</span>
                      <span className="italic">"{createdOrder.notes}"</span>
                    </div>
                  )}
                </div>

                <div className="p-3.5 bg-[#FBF5E6] rounded-r-lg border-l-4 border-[#C58B2B] text-xs text-[#926411] flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-[#C58B2B] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Ikan dipuasakan dalam air mengalir agar bebas bau lumpur dan dipersiapkan hidup saat jam penjemputan di kolam.
                  </p>
                </div>
              </div>

              <div className="md:col-span-6 bg-[#F3F5F4] p-6 rounded-lg border border-[#D8DFDC] space-y-5">
                <div className="border-b border-[#D8DFDC] pb-3.5">
                  <span className="text-xs font-semibold text-[#52605C] block">
                    Ringkasan Komoditas
                  </span>
                  <h4 className="text-base font-bold text-[#18201E] mt-1">
                    {createdOrder.product_name}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-[#52605C] mt-1.5">
                    <span>Ukuran: <strong className="text-[#18201E]">{createdOrder.product_grade}</strong></span>
                    <span className="font-bold text-[#0E342D] tabular-nums">{createdOrder.quantity_kg} kg</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-[#18201E]">Total Pembayaran</span>
                  <span className="text-xl font-extrabold text-[#0E342D] tabular-nums">
                    {formatRupiah(createdOrder.total_price)}
                  </span>
                </div>

                <div className="p-3.5 rounded-lg bg-white border border-[#D8DFDC] text-xs space-y-1">
                  <span className="font-semibold text-[#0E342D] flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#1B5E50]" />
                    Lokasi Pengambilan di Kolam
                  </span>
                  <p className="text-[#52605C] leading-relaxed pl-5">
                    {createdOrder.pickup_location}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-4 rounded-lg bg-[#1B5E50] hover:bg-[#0E342D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors text-center"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Konfirmasi via WhatsApp Sekarang</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>

                  <button
                    onClick={() => setCreatedOrder(null)}
                    className="w-full py-2.5 px-4 rounded-lg border border-[#D8DFDC] bg-white text-[#18201E] text-xs font-semibold hover:bg-[#F3F5F4] transition-colors"
                  >
                    Buat Pesanan Baru
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Input Form */
            <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Form Fields */}
              <div className="lg:col-span-7 p-6 sm:p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[#D8DFDC]">
                {/* 1. Produk & Volume */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0E342D]">
                    <Scale className="w-4 h-4 text-[#C58B2B]" />
                    <span><span className="text-[#926411]">1.</span> Pilihan Produk & Jumlah</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                    <div className="sm:col-span-8">
                      <label htmlFor="productSelect" className="block text-xs font-medium text-[#52605C] mb-1.5">
                        Pilihan Produk Ikan Lele <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="productSelect"
                        value={selectedProductId}
                        onChange={(e) => {
                          setSelectedProductId(e.target.value);
                          if (errors.product) setErrors((prev) => ({ ...prev, product: null }));
                        }}
                        onBlur={() => handleBlur('product')}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#18201E] font-medium focus:outline-none bg-white transition-colors ${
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
                        <p className="text-red-600 text-xs flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.product}</span>
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-4">
                      <label htmlFor="quantityInput" className="block text-xs font-medium text-[#52605C] mb-1.5">
                        Kuantitas (Kg) <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="quantityInput"
                          type="number"
                          min="1"
                          required
                          value={quantityKg}
                          onChange={(e) => {
                            setQuantityKg(e.target.value);
                            if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: null }));
                          }}
                          onBlur={() => handleBlur('quantity')}
                          className={`w-full pl-3.5 pr-10 py-2.5 rounded-lg border text-sm font-bold tabular-nums text-[#18201E] focus:outline-none transition-colors ${
                            errors.quantity && touched.quantity
                              ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                              : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                          }`}
                          aria-invalid={Boolean(errors.quantity && touched.quantity)}
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#52605C] pointer-events-none">
                          kg
                        </span>
                      </div>
                      {errors.quantity && touched.quantity && (
                        <p className="text-red-600 text-xs flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.quantity}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Pilihan Cepat */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-xs text-[#52605C] mr-1">Pilihan cepat:</span>
                    {[5, 10, 20, 25, 50].map((kg) => (
                      <button
                        key={kg}
                        type="button"
                        onClick={() => {
                          setQuantityKg(kg);
                          if (errors.quantity) setErrors((prev) => ({ ...prev, quantity: null }));
                        }}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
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
                <div className="space-y-3 pt-5 border-t border-[#D8DFDC]">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0E342D]">
                    <Phone className="w-4 h-4 text-[#C58B2B]" />
                    <span><span className="text-[#926411]">2.</span> Data Pemesan</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="customerNameInput" className="block text-xs font-medium text-[#52605C] mb-1.5">
                        Nama Lengkap Pemesan <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="customerNameInput"
                        type="text"
                        placeholder="Contoh: Budi Santoso"
                        value={customerName}
                        onChange={(e) => {
                          setCustomerName(e.target.value);
                          if (errors.customerName) setErrors((prev) => ({ ...prev, customerName: null }));
                        }}
                        onBlur={() => handleBlur('customerName')}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#18201E] focus:outline-none transition-colors ${
                          errors.customerName && touched.customerName
                            ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                            : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                        }`}
                        aria-invalid={Boolean(errors.customerName && touched.customerName)}
                      />
                      {errors.customerName && touched.customerName && (
                        <p className="text-red-600 text-xs flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="customerPhoneInput" className="block text-xs font-medium text-[#52605C] mb-1.5">
                        Nomor WhatsApp Aktif <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="customerPhoneInput"
                        type="tel"
                        placeholder="081234567890 atau +628123456789"
                        value={customerPhone}
                        onChange={(e) => {
                          setCustomerPhone(e.target.value);
                          if (errors.customerPhone) setErrors((prev) => ({ ...prev, customerPhone: null }));
                        }}
                        onBlur={() => handleBlur('customerPhone')}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#18201E] focus:outline-none tabular-nums transition-colors ${
                          errors.customerPhone && touched.customerPhone
                            ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                            : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                        }`}
                        aria-invalid={Boolean(errors.customerPhone && touched.customerPhone)}
                      />
                      {errors.customerPhone && touched.customerPhone && (
                        <p className="text-red-600 text-xs flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.customerPhone}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 3. Jadwal Pengambilan */}
                <div className="space-y-3 pt-5 border-t border-[#D8DFDC]">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0E342D]">
                    <Clock className="w-4 h-4 text-[#C58B2B]" />
                    <span><span className="text-[#926411]">3.</span> Jadwal Pengambilan di Kolam</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label htmlFor="pickupDateInput" className="block text-xs font-medium text-[#52605C] mb-1.5">
                        Tanggal Pengambilan <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="pickupDateInput"
                          type="date"
                          min={todayStr}
                          value={pickupDate}
                          onChange={(e) => {
                            setPickupDate(e.target.value);
                            if (errors.pickupDate) setErrors((prev) => ({ ...prev, pickupDate: null }));
                          }}
                          onBlur={() => handleBlur('pickupDate')}
                          className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#18201E] focus:outline-none bg-white transition-colors ${
                            errors.pickupDate && touched.pickupDate
                              ? 'border-red-400 bg-red-50/20 focus:border-red-500'
                              : 'border-[#D8DFDC] focus:border-[#1B5E50]'
                          }`}
                          aria-invalid={Boolean(errors.pickupDate && touched.pickupDate)}
                        />
                      </div>
                      {errors.pickupDate && touched.pickupDate && (
                        <p className="text-red-600 text-xs flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.pickupDate}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="pickupTimeSelect" className="block text-xs font-medium text-[#52605C] mb-1.5">
                        Jam Pengambilan <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="pickupTimeSelect"
                        value={pickupTime}
                        onChange={(e) => {
                          setPickupTime(e.target.value);
                          if (errors.pickupTime) setErrors((prev) => ({ ...prev, pickupTime: null }));
                        }}
                        onBlur={() => handleBlur('pickupTime')}
                        className={`w-full px-3.5 py-2.5 rounded-lg border text-sm text-[#18201E] focus:outline-none bg-white transition-colors ${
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
                        <p className="text-red-600 text-xs flex items-center gap-1 mt-1 font-medium">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.pickupTime}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 4. Catatan Opsional */}
                <div className="pt-5 border-t border-[#D8DFDC]">
                  <label htmlFor="notesInput" className="block text-xs font-medium text-[#52605C] mb-1.5">
                    Catatan Tambahan untuk Petugas Kolam (Opsional)
                  </label>
                  <input
                    id="notesInput"
                    type="text"
                    placeholder="Contoh: Disiangi bersih / minta lele yang lincah siap olah..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#D8DFDC] text-sm text-[#18201E] focus:border-[#1B5E50] focus:outline-none"
                  />
                </div>
              </div>

              {/* Right Column: Preview, Location, Summary, and Submit */}
              <div className="lg:col-span-5 p-6 sm:p-8 bg-[#F3F5F4] flex flex-col justify-between space-y-5">
                <div className="space-y-4">
                  {/* Product Snapshot */}
                  <div className="bg-white p-3.5 rounded-lg border border-[#D8DFDC] flex items-center gap-3.5">
                    <div className="w-16 h-16 rounded-md overflow-hidden bg-[#F3F5F4] border border-[#D8DFDC] shrink-0">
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
                      <h5 className="text-sm font-bold text-[#18201E] truncate mt-1">
                        {currentProduct?.name}
                      </h5>
                      <span className="text-xs font-bold text-[#0E342D] tabular-nums">
                        {formatRupiah(pricePerKg)} / kg
                      </span>
                    </div>
                  </div>

                  {/* Pickup Location Info */}
                  <div className="p-4 rounded-r-lg bg-[#FBF5E6] border border-[#C58B2B]/30 border-l-4 border-l-[#C58B2B] text-xs space-y-1.5">
                    <span className="font-bold text-[#926411] flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#C58B2B] shrink-0" />
                      Titik Pengambilan (Pickup Only)
                    </span>
                    <p className="text-[#926411]/90 leading-relaxed pl-5">
                      {settings.pickup_address}
                    </p>
                  </div>

                  {/* Price Breakdown */}
                  <div className="p-4 rounded-lg bg-white border border-[#D8DFDC] space-y-2.5">
                    <span className="text-xs font-bold text-[#0E342D] block">
                      Ringkasan Biaya Pesanan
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
                    <div className="pt-2.5 border-t border-[#D8DFDC] flex items-center justify-between">
                      <span className="text-xs font-bold text-[#18201E]">Estimasi Total</span>
                      <span className="text-lg font-extrabold text-[#0E342D] tabular-nums">
                        {formatRupiah(subtotal)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Submit Button */}
                <div className="space-y-2.5 pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 px-4 rounded-lg bg-[#1B5E50] hover:bg-[#0E342D] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Kirim Pesanan Sekarang</span>
                  </button>

                  <div className="flex items-center justify-center gap-1.5 text-xs text-[#52605C]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#1B5E50]" />
                    <span>Diteruskan langsung ke sistem operasional LeleQu</span>
                  </div>
                </div>
              </div>
            </form>
          )}
        </ScrollReveal>
      </section>
    </div>
  );
};
