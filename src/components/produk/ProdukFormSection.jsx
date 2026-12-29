import { useEffect, useState } from 'react';
import { Plus, Trash2, Save, X, Layers, AlertCircle } from 'lucide-react';

const SIZE_OPTIONS = ['38', '39', '40', '41', '42', '43', '44'];

const COLOR_HEX_MAP = {
  Hitam: '#1E293B',
  Putih: '#F8FAFC',
  Navy: '#1E3A8A',
  Cream: '#EDE4D3',
  'Abu-abu': '#64748B',
  Merah: '#DC2626',
  Cokelat: '#78350F',
  Hijau: '#166534',
};

const COLOR_OPTIONS = Object.keys(COLOR_HEX_MAP);

const formatNumberDots = (value) => {
  if (value === '' || value === null || value === undefined) return '';
  const digits = String(value).replace(/\D/g, '');
  if (!digits) return '';
  return new Intl.NumberFormat('id-ID').format(Number(digits));
};

const sanitizeDigits = (rawValue) => {
  return String(rawValue).replace(/\D/g, '').replace(/^0+(?=\d)/, '');
};

export default function ProdukFormSection({
  mode = 'add',
  initialData = null,
  categories = [],
  brands = [],
  existingProducts = [],
  onSave,
  onClose,
}) {
  const isEdit = mode === 'edit' && Boolean(initialData);

  const [sku, setSku] = useState(isEdit ? initialData.sku : '');
  const [name, setName] = useState(isEdit ? initialData.name : '');
  const [category, setCategory] = useState(
    isEdit ? initialData.category : categories[0]?.name || ''
  );
  const [brand, setBrand] = useState(
    isEdit ? initialData.brand : brands[0]?.name || ''
  );
  const [buyPrice, setBuyPrice] = useState(
    isEdit ? String(initialData.buyPrice) : ''
  );
  const [sellPrice, setSellPrice] = useState(
    isEdit ? String(initialData.sellPrice) : ''
  );
  const [variants, setVariants] = useState(() => {
    if (isEdit && initialData.variants?.length > 0) {
      return initialData.variants.map((v, idx) => ({
        rowId: idx + 1,
        size: String(v.size),
        color: v.color || initialData.color || 'Hitam',
        stock: String(v.stock),
        minStock: String(v.minStock ?? initialData.minStock ?? 5),
      }));
    }
    return [{ rowId: 1, size: '40', color: 'Hitam', stock: '0', minStock: '5' }];
  });

  const [formError, setFormError] = useState('');

  // Tutup modal saat menekan tombol Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleAddVariantRow = () => {
    const usedSizes = variants.map((v) => v.size);
    const nextSize = SIZE_OPTIONS.find((sz) => !usedSizes.includes(sz)) || '40';
    const nextRowId = variants.reduce((max, r) => Math.max(max, r.rowId), 0) + 1;
    const defaultColor = variants[0]?.color || 'Hitam';

    setVariants((prev) => [
      ...prev,
      { rowId: nextRowId, size: nextSize, color: defaultColor, stock: '0', minStock: '5' },
    ]);
    setFormError('');
  };

  const handleVariantChange = (rowId, field, value) => {
    const cleanedValue =
      field === 'stock' || field === 'minStock' ? sanitizeDigits(value) : value;

    setVariants((prev) =>
      prev.map((row) => (row.rowId === rowId ? { ...row, [field]: cleanedValue } : row))
    );
    setFormError('');
  };

  const handleRemoveVariantRow = (rowId) => {
    if (variants.length <= 1) {
      setFormError('Minimal harus ada 1 varian ukuran untuk setiap produk.');
      return;
    }
    setVariants((prev) => prev.filter((row) => row.rowId !== rowId));
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const trimmedSku = sku.trim().toUpperCase();
    const trimmedName = name.trim();
    const buyPriceNum = Number(buyPrice) || 0;
    const sellPriceNum = Number(sellPrice) || 0;

    if (!trimmedSku || !trimmedName) {
      setFormError('Kode SKU dan Nama Model Sepatu wajib diisi.');
      return;
    }

    if (!category || !brand) {
      setFormError('Kategori dan Merek wajib dipilih.');
      return;
    }

    const isDuplicateSku = existingProducts.some(
      (p) =>
        p.sku.toLowerCase() === trimmedSku.toLowerCase() &&
        (!isEdit || p.id !== initialData.id)
    );
    if (isDuplicateSku) {
      setFormError(`Kode SKU "${trimmedSku}" sudah digunakan produk lain.`);
      return;
    }

    if (buyPriceNum <= 0 || sellPriceNum <= 0) {
      setFormError('Harga Beli dan Harga Jual harus lebih dari Rp 0.');
      return;
    }

    if (variants.length === 0) {
      setFormError('Tambahkan minimal 1 varian ukuran.');
      return;
    }

    const sizeSet = new Set();
    for (const row of variants) {
      if (sizeSet.has(row.size)) {
        setFormError(
          `Ukuran ${row.size} terinput lebih dari sekali. Setiap baris varian harus memakai ukuran berbeda.`
        );
        return;
      }
      sizeSet.add(row.size);
    }

    const cleanedVariants = variants
      .map((row) => ({
        size: Number(row.size),
        color: row.color || 'Hitam',
        stock: Number(row.stock) || 0,
        minStock: Number(row.minStock) || 5,
      }))
      .sort((a, b) => a.size - b.size);

    const totalStock = cleanedVariants.reduce((sum, v) => sum + v.stock, 0);
    const minStock = cleanedVariants[0]?.minStock ?? 5;
    const primaryColor = cleanedVariants[0]?.color || 'Hitam';
    const colorHex = COLOR_HEX_MAP[primaryColor] || '#64748B';
    const status =
      totalStock === 0
        ? 'Stok Habis'
        : totalStock <= minStock
        ? 'Stok Menipis'
        : 'Stok Aman';

    const keepOldSelected =
      isEdit &&
      cleanedVariants.some(
        (v) => v.size === initialData.selectedSize && v.stock > 0
      );
    const selectedSize = keepOldSelected
      ? initialData.selectedSize
      : cleanedVariants.find((v) => v.stock > 0)?.size || cleanedVariants[0].size;

    const payload = {
      sku: trimmedSku,
      name: trimmedName,
      category,
      brand,
      color: primaryColor,
      colorHex,
      buyPrice: buyPriceNum,
      sellPrice: sellPriceNum,
      totalStock,
      minStock,
      status,
      selectedSize,
      variants: cleanedVariants,
    };

    onSave(payload);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="produk-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Popup (Tetap diam di atas) */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50/70 shrink-0">
          <div>
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold mb-1 ${
                isEdit ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-[#F86C6B]'
              }`}
            >
              {isEdit ? `Mode Edit Produk • ${initialData.id}` : 'Mode Tambah Produk Baru'}
            </span>
            <h3 id="produk-modal-title" className="text-lg font-bold text-slate-800">
              {isEdit ? 'Edit Data Produk & Varian Ukuran' : 'Tambah Produk Sepatu Baru'}
            </h3>
          </div>

          <button
            type="button"
            aria-label="Tutup modal produk"
            onClick={onClose}
            className="p-2 rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Wrapper (flex-1 min-h-0 wajib agar bagian tengah yang di-scroll, bukan footer terdorong keluar) */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          {/* Body Scrollable di Tengah */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Informasi Dasar Produk */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Kode SKU Induk
                </label>
                <input
                  type="text"
                  value={sku}
                  onChange={(e) => {
                    setSku(e.target.value);
                    setFormError('');
                  }}
                  placeholder="Contoh: CMP-GZL-LOW-HTM"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-mono text-slate-800 uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Nama Model Sepatu
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setFormError('');
                  }}
                  placeholder="Masukkan nama sepatu"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Kategori</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                >
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">Merek</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                >
                  {brands.map((b) => (
                    <option key={b.id} value={b.name}>
                      {b.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Harga Beli (Rp)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatNumberDots(buyPrice)}
                    onChange={(e) => {
                      setBuyPrice(sanitizeDigits(e.target.value));
                      setFormError('');
                    }}
                    placeholder="310.000"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Harga Jual (Rp)
                  </label>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatNumberDots(sellPrice)}
                    onChange={(e) => {
                      setSellPrice(sanitizeDigits(e.target.value));
                      setFormError('');
                    }}
                    placeholder="408.000"
                    className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                  />
                </div>
              </div>
            </div>

            {/* Sub-Tabel Input Varian Ukuran, Warna, Stok & Stok Minimum */}
            <div className="rounded-xl border border-slate-200 overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#F86C6B]" />
                  <h4 className="text-sm font-bold text-slate-800">
                    Daftar Varian Ukuran &amp; Warna ({variants.length} baris)
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={handleAddVariantRow}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700 hover:border-[#F86C6B] hover:text-[#F86C6B] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Baris Varian</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase bg-white">
                      <th className="py-3 px-4">Ukuran (EU)</th>
                      <th className="py-3 px-4">Warna</th>
                      <th className="py-3 px-4">{isEdit ? 'Stok Saat Ini' : 'Stok Awal (Pasang)'}</th>
                      <th className="py-3 px-4">Stok Minimum</th>
                      <th className="py-3 px-4 text-center">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {variants.map((row) => {
                      const colorList = COLOR_OPTIONS.includes(row.color)
                        ? COLOR_OPTIONS
                        : [row.color, ...COLOR_OPTIONS];

                      return (
                        <tr key={row.rowId} className="bg-white">
                          <td className="py-2.5 px-4">
                            <select
                              value={row.size}
                              onChange={(e) =>
                                handleVariantChange(row.rowId, 'size', e.target.value)
                              }
                              className="w-28 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-[#F86C6B]"
                            >
                              {SIZE_OPTIONS.map((sz) => (
                                <option key={sz} value={sz}>
                                  {sz}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 px-4">
                            <select
                              value={row.color}
                              onChange={(e) =>
                                handleVariantChange(row.rowId, 'color', e.target.value)
                              }
                              className="w-36 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-[#F86C6B]"
                            >
                              {colorList.map((clr) => (
                                <option key={clr} value={clr}>
                                  {clr}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="py-2.5 px-4">
                            <input
                              type="text"
                              inputMode="numeric"
                              value={row.stock}
                              onChange={(e) =>
                                handleVariantChange(row.rowId, 'stock', e.target.value)
                              }
                              className="w-28 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
                            />
                          </td>
                          <td className="py-2.5 px-4">
                            <input
                              type="text"
                              inputMode="numeric"
                              value={row.minStock}
                              onChange={(e) =>
                                handleVariantChange(row.rowId, 'minStock', e.target.value)
                              }
                              className="w-28 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
                            />
                          </td>
                          <td className="py-2.5 px-4 text-center">
                            <button
                              type="button"
                              onClick={() => handleRemoveVariantRow(row.rowId)}
                              aria-label="Hapus varian"
                              className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pesan Validasi Form */}
            {formError && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 flex items-center gap-2 text-xs text-rose-700">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{formError}</span>
              </div>
            )}
          </div>

          {/* Footer Tombol (Tetap diam di bawah) */}
          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50/70 flex items-center justify-end gap-3 shrink-0">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              <span>{isEdit ? 'Simpan Perubahan' : 'Simpan Produk & Varian'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}