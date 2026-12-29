import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext.jsx';
import { ConfirmationModal } from '../../components/common/ConfirmationModal.jsx';
import { aiApi } from '../../services/aiApi.js';
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Eye,
  X,
  Filter,
  RefreshCw,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

export const ManageProducts = () => {
  const {
    products,
    loadingProducts,
    errorProducts,
    fetchProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    setSelectedProduct,
  } = useApp();
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('all');

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // AI Draft states (human-in-the-loop)
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiDraftNotice, setAiDraftNotice] = useState('');

  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: '',
    grade: 'Konsumsi (8–10 ekor/kg)',
    price_per_kg: 25000,
    image_url: '/assets/foto/Ikan_lele_segar_5b6a360e.jpg',
    is_available: true,
    min_order: '3 kg',
    characteristics: 'Ukuran seragam, Daging padat & kenyal, Bebas bau lumpur',
  });

  const availableImagePresets = [
    { label: 'Lele Segar Baskom', url: '/assets/foto/Ikan_lele_segar_5b6a360e.jpg' },
    { label: 'Lele Frozen Vacuum', url: '/assets/foto/lele_frozen_577f6962.jpg' },
    { label: 'Fillet Lele Boneless', url: '/assets/foto/lele_fillet_ab2007db.jpg' },
    { label: 'Rolade Lele Siap Masak', url: '/assets/foto/Rolade_lele_1c433422.jpg' },
    { label: 'Kolam LeleQu Bobotsari', url: '/assets/foto/kolam_lele_tok_18245844.jpeg' },
  ];

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchSearch =
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.grade.toLowerCase().includes(search.toLowerCase());
      const matchGrade =
        gradeFilter === 'all' || p.grade.toLowerCase().includes(gradeFilter.toLowerCase());
      return matchSearch && matchGrade;
    });
  }, [products, search, gradeFilter]);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setAiPrompt('');
    setAiError('');
    setAiDraftNotice('');
    setFormData({
      name: '',
      slug: '',
      description: '',
      grade: 'Konsumsi (8–10 ekor/kg)',
      price_per_kg: 25000,
      image_url: '/assets/foto/Ikan_lele_segar_5b6a360e.jpg',
      is_available: true,
      min_order: '3 kg',
      characteristics: 'Ukuran seragam, Daging padat & kenyal, Bebas bau lumpur',
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (prod) => {
    setEditingProduct(prod);
    setAiPrompt('');
    setAiError('');
    setAiDraftNotice('');
    setFormData({
      name: prod.name,
      slug: prod.slug,
      description: prod.description,
      grade: prod.grade,
      price_per_kg: prod.price_per_kg,
      image_url: prod.image_url,
      is_available: prod.is_available,
      min_order: prod.min_order || '5 kg',
      characteristics: prod.characteristics ? prod.characteristics.join(', ') : '',
    });
    setIsFormOpen(true);
  };

  const handleGenerateAiDraft = async () => {
    setAiError('');
    setAiDraftNotice('');
    const trimmed = aiPrompt.trim();
    if (trimmed.length < 10) {
      setAiError('Masukkan catatan produk minimal 10 karakter sebelum membuat draf AI.');
      return;
    }

    setIsGeneratingAi(true);
    try {
      const { draft, meta } = await aiApi.generateProductDraft(trimmed);
      if (draft) {
        // Human-in-the-loop: hanya mengisi form sebagai draf, belum disimpan ke DB
        setFormData((prev) => ({
          ...prev,
          name: draft.name,
          slug: '',
          grade: draft.category,
          price_per_kg: Number(draft.price),
          min_order: draft.minOrder,
          description: draft.description,
          characteristics: Array.isArray(draft.characteristics)
            ? draft.characteristics.join(', ')
            : prev.characteristics,
        }));
        const fallbackInfo =
          meta?.fallbackFields?.length > 0
            ? ` (Nilai fallback diterapkan pada: ${meta.fallbackFields.join(', ')}).`
            : '';
        setAiDraftNotice(
          `Draf diisi oleh AI. Periksa seluruh kolom lalu klik "${
            editingProduct ? 'Simpan Perubahan' : 'Tambahkan Produk'
          }" untuk menyimpan ke database.${fallbackInfo}`
        );
      }
    } catch (err) {
      setAiError(err.message || 'Gagal membuat draf produk dengan AI.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const chars = formData.characteristics
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const slug = formData.slug || formData.name.toLowerCase().replace(/\s+/g, '-');

    const payload = {
      name: formData.name,
      slug,
      description: formData.description,
      grade: formData.grade,
      price_per_kg: Number(formData.price_per_kg),
      image_url: formData.image_url,
      is_available: formData.is_available,
      min_order: formData.min_order,
      characteristics: chars,
    };

    const result = editingProduct
      ? await updateProduct(editingProduct.id, payload)
      : await addProduct(payload);

    setIsSubmitting(false);
    if (result?.success) {
      setIsFormOpen(false);
    }
  };

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-neutral-200 shadow-xs">
        <div>
          <h1 className="text-xl font-extrabold text-[#202923]">Manajemen Produk Kolam</h1>
          <p className="text-xs text-[#6B786F]">
            Tambah, perbarui, dan kontrol ketersediaan stok ikan lele untuk katalog publik.
          </p>
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-4 py-2.5 bg-[#1B6044] hover:bg-[#123F2E] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-xs transition-colors self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Produk Baru</span>
        </button>
      </div>

      {/* Filter and Search */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-white p-4 rounded-2xl border border-neutral-200">
        <div className="relative w-full sm:flex-1">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari produk berdasarkan nama atau grade..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-[#F8FAF6] border border-neutral-200 focus:outline-none focus:border-[#1B6044]"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-[#6B786F]" />
          <select
            value={gradeFilter}
            onChange={(e) => setGradeFilter(e.target.value)}
            className="px-3 py-2 text-xs rounded-xl bg-[#F8FAF6] border border-neutral-200 text-[#202923] focus:outline-none focus:border-[#1B6044]"
          >
            <option value="all">Semua Ukuran</option>
            <option value="Konsumsi">Lele Konsumsi</option>
            <option value="Super">Lele Super / Jumbo</option>
            <option value="Frozen">Frozen / Olahan</option>
          </select>
        </div>
      </div>

      {/* Info penyimpanan in-memory backend & Error state */}
      {errorProducts ? (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-xs text-red-800">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">Koneksi ke Backend NestJS Bermasalah</span>
              <span>{errorProducts}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={fetchProducts}
            className="px-3.5 py-2 bg-[#1B6044] hover:bg-[#123F2E] text-white text-xs font-bold rounded-xl inline-flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Muat Ulang</span>
          </button>
        </div>
      ) : (
        <div className="bg-[#E8F3E9]/70 border border-[#78B98B]/40 rounded-2xl px-4 py-3 text-xs text-[#123F2E]">
          Data produk dikelola melalui API NestJS + PostgreSQL (Prisma) dan operasi ubah/hapus dilindungi autentikasi JWT.
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-3xl border border-neutral-200 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F8FAF6] text-[#6B786F] font-semibold border-b border-neutral-100">
              <tr>
                <th className="py-3 px-4">Foto & Nama Produk</th>
                <th className="py-3 px-4">Ukuran / Kategori</th>
                <th className="py-3 px-4">Harga / kg</th>
                <th className="py-3 px-4">Min. Order</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {loadingProducts ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[#6B786F]">
                    Memuat data produk dari backend NestJS...
                  </td>
                </tr>
              ) : filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-neutral-400">
                    Tidak ada produk yang ditemukan.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((p) => (
                  <tr key={p.id} className="hover:bg-neutral-50/50">
                    <td className="py-3 px-4 flex items-center gap-3 font-semibold text-[#202923]">
                      <img
                        src={p.image_url}
                        alt={p.name}
                        className="w-10 h-10 rounded-xl object-cover bg-neutral-100 shrink-0"
                      />
                      <div>
                        <span className="block">{p.name}</span>
                        <span className="text-[11px] text-[#6B786F] font-normal line-clamp-1 max-w-xs">
                          {p.description}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-[#6B786F] font-medium">{p.grade}</td>
                    <td className="py-3 px-4 font-mono font-bold text-[#123F2E]">
                      {formatRupiah(p.price_per_kg)}
                    </td>
                    <td className="py-3 px-4 text-[#6B786F] font-mono">{p.min_order || '-'}</td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => setSelectedProduct(p)}
                          className="p-1.5 text-neutral-500 hover:text-[#1B6044] hover:bg-[#E8F3E9] rounded-lg transition-colors"
                          title="Preview Detail"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(p)}
                          className="p-1.5 text-neutral-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Edit Produk"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeleteTarget(p)}
                          className="p-1.5 text-neutral-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Hapus Produk"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-neutral-200 my-8">
            <div className="flex items-center justify-between pb-4 border-b border-neutral-100">
              <h3 className="text-base font-bold text-[#202923]">
                {editingProduct ? 'Edit Informasi Produk' : 'Tambah Produk Baru ke Katalog'}
              </h3>
              <button
                onClick={() => setIsFormOpen(false)}
                className="text-neutral-400 hover:text-neutral-700"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitForm} className="space-y-4 pt-4">
              {/* AI Product Draft Assistant (Human-in-the-Loop) */}
              <div className="p-4 rounded-2xl bg-[#F8FAF6] border border-[#78B98B]/40 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#123F2E]">
                    <Sparkles className="w-3.5 h-3.5 text-[#1B6044]" />
                    <span>Bantuan Draf AI (Gemini)</span>
                  </div>
                  <span className="text-[10px] font-semibold text-[#6B786F]">
                    Draf saja (tidak simpan otomatis)
                  </span>
                </div>
                <textarea
                  rows={2}
                  placeholder="Contoh: Lele asap khas Purbalingga 500gr harga 38000 minimal pesan 2 pack, tanpa pengawet, cocok untuk mangut..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-neutral-300 bg-white text-xs text-[#202923] focus:border-[#1B6044] focus:outline-none"
                />
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-[#6B786F]">
                    Minimal 10 karakter. Hasil AI akan mengisi kolom form di bawah.
                  </span>
                  <button
                    type="button"
                    disabled={isGeneratingAi}
                    onClick={handleGenerateAiDraft}
                    className="px-3.5 py-1.5 rounded-lg bg-[#123F2E] hover:bg-[#1B6044] disabled:opacity-60 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isGeneratingAi ? 'Membuat Draf...' : 'Buat Draf dengan AI'}</span>
                  </button>
                </div>
                {aiError && (
                  <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-[11px] text-red-700 flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                    <span>{aiError}</span>
                  </div>
                )}
                {aiDraftNotice && (
                  <div className="p-2.5 rounded-xl bg-[#E8F3E9] border border-[#78B98B]/50 text-[11px] text-[#123F2E]">
                    {aiDraftNotice}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B786F] mb-1">
                  Nama Produk *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Ikan Lele Konsumsi (8–10 ekor/kg)"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs text-[#202923] focus:border-[#1B6044] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-[#6B786F] mb-1">
                    Ukuran / Kategori Produk *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Konsumsi (8–10 ekor/kg) atau Super Jumbo (6–8 ekor/kg)"
                    value={formData.grade}
                    onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs text-[#202923] focus:border-[#1B6044] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#6B786F] mb-1">
                    Harga per Kilogram (Rp) *
                  </label>
                  <input
                    type="number"
                    required
                    min="0"
                    step="100"
                    placeholder="25000"
                    value={formData.price_per_kg}
                    onChange={(e) => setFormData({ ...formData, price_per_kg: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs text-[#202923] focus:border-[#1B6044] focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B786F] mb-1">
                  Minimal Pemesanan
                </label>
                <input
                  type="text"
                  placeholder="Contoh: 3 kg atau 5 pack"
                  value={formData.min_order}
                  onChange={(e) => setFormData({ ...formData, min_order: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs text-[#202923] focus:border-[#1B6044] focus:outline-none"
                />
              </div>

              {/* Image Selection */}
              <div>
                <label className="block text-xs font-medium text-[#6B786F] mb-1">
                  Foto Produk (Pilih Preset atau Masukkan URL)
                </label>
                <input
                  type="text"
                  required
                  value={formData.image_url}
                  onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs text-[#202923] focus:border-[#1B6044] focus:outline-none font-mono"
                />

                <div className="flex items-center gap-2 mt-2 overflow-x-auto pb-1">
                  {availableImagePresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setFormData({ ...formData, image_url: preset.url })}
                      className={`text-[10px] px-2 py-1 rounded-md border shrink-0 transition-colors ${
                        formData.image_url === preset.url
                          ? 'bg-[#123F2E] text-white border-[#123F2E]'
                          : 'bg-neutral-50 text-neutral-600 border-neutral-200 hover:bg-neutral-100'
                      }`}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B786F] mb-1">
                  Deskripsi Lengkap Produk *
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Jelaskan karakteristik daging, asal kolam, dan saran pengolahan..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs text-[#202923] focus:border-[#1B6044] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#6B786F] mb-1">
                  Karakteristik Keunggulan (pisahkan dengan koma)
                </label>
                <input
                  type="text"
                  placeholder="Bebas bau lumpur, Daging padat, Pemberokan 24 jam"
                  value={formData.characteristics}
                  onChange={(e) => setFormData({ ...formData, characteristics: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl border border-neutral-300 text-xs text-[#202923] focus:border-[#1B6044] focus:outline-none"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-4 py-2 rounded-xl border border-neutral-300 text-xs font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-5 py-2 rounded-xl bg-[#1B6044] hover:bg-[#123F2E] disabled:opacity-60 text-white text-xs font-bold"
                >
                  {isSubmitting
                    ? 'Menyimpan...'
                    : editingProduct
                      ? 'Simpan Perubahan'
                      : 'Tambahkan Produk'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmationModal
        isOpen={Boolean(deleteTarget)}
        title="Hapus Produk?"
        message={`Apakah Anda yakin ingin menghapus produk "${deleteTarget?.name}"? Produk ini tidak akan lagi tampil di katalog publik.`}
        confirmLabel="Hapus Produk"
        onConfirm={async () => {
          if (deleteTarget) {
            await deleteProduct(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
        onClose={() => setDeleteTarget(null)}
      />
    </div>
  );
};
