import { useState } from 'react';
import {
  ArrowDownToLine,
  RotateCcw,
  History,
  Save,
  Search,
  CheckCircle2,
  AlertCircle,
  X,
  Plus,
  Minus,
} from 'lucide-react';

// Helper 1: Ambil angka bulat positif saja (cegah tanda minus / huruf)
const sanitizeDigits = (rawValue) => {
  return String(rawValue).replace(/\D/g, '').replace(/^0+(?=\d)/, '');
};

// Helper 2: Format waktu saat ini agar seragam dengan riwayat dari KasirPage
const formatNowDateTime = () => {
  const now = new Date();
  const datePart = now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timePart = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return `${datePart}, ${timePart.replace('.', ':')}`;
};

// Helper 3: Generate ID mutasi berikutnya tanpa duplikat (cth: MUT-006)
const getNextMutationId = (mutationsList = []) => {
  const maxIdNum = mutationsList.reduce((max, mut) => {
    const parsed = parseInt(String(mut.id).replace('MUT-', ''), 10);
    return Number.isNaN(parsed) ? max : Math.max(max, parsed);
  }, 0);
  return `MUT-${String(maxIdNum + 1).padStart(3, '0')}`;
};

export default function InventoriPage({
  currentUser,
  products = [],
  setProducts,
  stockMutations = [],
  setStockMutations,
}) {
  // Tab aktif: 'masuk' | 'retur' | 'riwayat'
  const [activeTab, setActiveTab] = useState('masuk');

  // State form pencatatan mutasi (key berformat "PRD-001::40")
  const [selectedVariantKey, setSelectedVariantKey] = useState('');
  const [adjustDirection, setAdjustDirection] = useState('kurang'); // khusus tab retur: 'tambah' | 'kurang'
  const [qty, setQty] = useState('');
  const [note, setNote] = useState('');

  // State filter & pencarian tabel riwayat
  const [searchQuery, setSearchQuery] = useState('');
  const [historyTypeFilter, setHistoryTypeFilter] = useState('all');

  // Banner feedback sukses / error
  const [feedback, setFeedback] = useState(null);

  // Ratakan produk -> daftar opsi per varian ukuran agar bisa pilih ukuran spesifik
  const allVariantOptions = products.flatMap((product) =>
    product.variants.map((variant) => ({
      key: `${product.id}::${variant.size}`,
      productId: product.id,
      productName: product.name,
      sku: product.sku,
      color: variant.color || product.color,
      size: variant.size,
      stock: variant.stock,
      minStock: variant.minStock ?? product.minStock ?? 5,
    }))
  );

  // Pakai pilihan manual jika masih ada, atau fallback ke varian pertama
  const effectiveVariantKey = allVariantOptions.some((opt) => opt.key === selectedVariantKey)
    ? selectedVariantKey
    : allVariantOptions[0]?.key || '';

  const selectedOption = allVariantOptions.find((opt) => opt.key === effectiveVariantKey) || null;

  const isFormVisible = activeTab === 'masuk' || activeTab === 'retur';
  const isStokMasukTab = activeTab === 'masuk';

  // Filter tabel riwayat sesuai tab aktif & kata kunci pencarian
  const filteredMutations = stockMutations.filter((mut) => {
    const matchTabType =
      activeTab === 'masuk'
        ? mut.type === 'Stok Masuk'
        : activeTab === 'retur'
        ? mut.type === 'Retur / Koreksi'
        : historyTypeFilter === 'all' || mut.type === historyTypeFilter;

    const keyword = searchQuery.trim().toLowerCase();
    const matchSearch =
      keyword === '' ||
      (mut.productName || '').toLowerCase().includes(keyword) ||
      (mut.sku || '').toLowerCase().includes(keyword) ||
      (mut.note || '').toLowerCase().includes(keyword) ||
      (mut.officer || '').toLowerCase().includes(keyword);

    return matchTabType && matchSearch;
  });

  const handleSwitchTab = (tab) => {
    setActiveTab(tab);
    setFeedback(null);
    setQty('');
    setNote('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFeedback(null);

    if (typeof setProducts !== 'function' || typeof setStockMutations !== 'function') {
      setFeedback({
        type: 'error',
        message: 'Prop setProducts / setStockMutations belum terhubung dari App.jsx.',
      });
      return;
    }

    if (!selectedOption) {
      setFeedback({
        type: 'error',
        message: 'Belum ada produk/varian yang bisa dipilih.',
      });
      return;
    }

    const qtyNum = parseInt(qty, 10);
    if (!qtyNum || qtyNum < 1) {
      setFeedback({
        type: 'error',
        message: 'Jumlah (Qty) minimal harus 1 pasang.',
      });
      return;
    }

    const delta = isStokMasukTab
      ? qtyNum
      : adjustDirection === 'tambah'
      ? qtyNum
      : -qtyNum;

    // Cegah stok varian menjadi minus saat pengurangan / retur keluar
    if (selectedOption.stock + delta < 0) {
      setFeedback({
        type: 'error',
        message: `Stok ${selectedOption.productName} (Uk. ${selectedOption.size}) tidak cukup. Sisa saat ini hanya ${selectedOption.stock} pasang.`,
      });
      return;
    }

    const mutationType = isStokMasukTab ? 'Stok Masuk' : 'Retur / Koreksi';
    const officerName = currentUser?.name || 'Admin';
    const nowFormatted = formatNowDateTime();
    const finalNote =
      note.trim() ||
      (isStokMasukTab
        ? 'Penambahan stok masuk dari supplier'
        : adjustDirection === 'tambah'
        ? 'Retur layak jual / penyesuaian stok tambah'
        : 'Retur barang cacat / koreksi stok kurang');

    // 1. Update stok varian terkait di state products secara immutable
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        if (product.id !== selectedOption.productId) return product;

        const updatedVariants = product.variants.map((variant) =>
          variant.size === selectedOption.size
            ? { ...variant, stock: Math.max(0, variant.stock + delta) }
            : variant
        );

        const newTotalStock = updatedVariants.reduce((sum, v) => sum + v.stock, 0);
        const minThreshold = product.minStock ?? 5;
        const newStatus =
          newTotalStock === 0
            ? 'Stok Habis'
            : newTotalStock <= minThreshold
            ? 'Stok Menipis'
            : 'Stok Aman';

        return {
          ...product,
          variants: updatedVariants,
          totalStock: newTotalStock,
          status: newStatus,
        };
      })
    );

    // 2. Tambahkan log mutasi baru di urutan paling atas
    const newMutation = {
      id: getNextMutationId(stockMutations),
      date: nowFormatted,
      sku: `${selectedOption.sku} (Uk. ${selectedOption.size} / ${selectedOption.color})`,
      productName: selectedOption.productName,
      type: mutationType,
      qty: delta > 0 ? `+${delta}` : String(delta),
      note: finalNote,
      officer: officerName,
    };

    setStockMutations((prevMutations) => [newMutation, ...prevMutations]);

    const newVariantStock = selectedOption.stock + delta;
    setQty('');
    setNote('');
    setFeedback({
      type: 'success',
      message: `${mutationType} dicatat! Stok ${selectedOption.productName} (Uk. ${selectedOption.size}) berubah dari ${selectedOption.stock} menjadi ${newVariantStock} pasang.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Tab Navigasi UI Inventori */}
      <div className="bg-white rounded-xl border border-slate-200 p-2 inline-flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => handleSwitchTab('masuk')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
            activeTab === 'masuk'
              ? 'bg-[#F86C6B] text-white font-semibold shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 font-medium'
          }`}
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>Stok Masuk</span>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchTab('retur')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
            activeTab === 'retur'
              ? 'bg-[#F86C6B] text-white font-semibold shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 font-medium'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retur / Koreksi Stok</span>
        </button>

        <button
          type="button"
          onClick={() => handleSwitchTab('riwayat')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
            activeTab === 'riwayat'
              ? 'bg-[#F86C6B] text-white font-semibold shadow-sm'
              : 'text-slate-600 hover:bg-slate-100 font-medium'
          }`}
        >
          <History className="w-4 h-4" />
          <span>Riwayat Mutasi</span>
        </button>
      </div>

      {/* Card Form Pencatatan (Hanya tampil di tab Stok Masuk & Retur / Koreksi) */}
      {isFormVisible && (
        <section className="bg-white rounded-xl border border-slate-200 p-6 space-y-5">
          <div>
            <h3 className="text-base font-bold text-slate-800">
              {isStokMasukTab
                ? 'Form Pencatatan Stok Masuk (Restock)'
                : 'Form Retur / Koreksi Stok'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              {isStokMasukTab
                ? 'Tambahkan jumlah stok sepatu per ukuran yang datang dari supplier atau distributor.'
                : 'Catat retur pelanggan atau koreksi selisih stock opname (tambah atau kurangi stok varian).'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            <div className={isStokMasukTab ? 'md:col-span-6' : 'md:col-span-5'}>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Pilih Produk &amp; Varian (Ukuran / Warna)
              </label>
              <select
                value={effectiveVariantKey}
                onChange={(e) => {
                  setSelectedVariantKey(e.target.value);
                  setFeedback(null);
                }}
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              >
                {products.map((product) => (
                  <optgroup key={product.id} label={`${product.name} (${product.brand})`}>
                    {product.variants.map((variant) => {
                      const varColor = variant.color || product.color;
                      return (
                        <option
                          key={`${product.id}::${variant.size}`}
                          value={`${product.id}::${variant.size}`}
                        >
                          {product.name} — Uk. {variant.size} / {varColor} (Sisa: {variant.stock} psg)
                        </option>
                      );
                    })}
                  </optgroup>
                ))}
              </select>
            </div>

            {!isStokMasukTab && (
              <div className="md:col-span-3">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Arah Penyesuaian
                </label>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setAdjustDirection('kurang')}
                    className={`inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      adjustDirection === 'kurang'
                        ? 'bg-rose-600 border-rose-600 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Minus className="w-3.5 h-3.5" />
                    <span>Kurangi</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAdjustDirection('tambah')}
                    className={`inline-flex items-center justify-center gap-1 py-2.5 px-2 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                      adjustDirection === 'tambah'
                        ? 'bg-emerald-600 border-emerald-600 text-white'
                        : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah</span>
                  </button>
                </div>
              </div>
            )}

            <div className={isStokMasukTab ? 'md:col-span-3' : 'md:col-span-2'}>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Jumlah (Qty)
              </label>
              <input
                type="text"
                inputMode="numeric"
                value={qty}
                onChange={(e) => {
                  setQty(sanitizeDigits(e.target.value));
                  setFeedback(null);
                }}
                placeholder="Cth: 10"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>

            <div className={isStokMasukTab ? 'md:col-span-3' : 'md:col-span-2'}>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Simpan</span>
              </button>
            </div>

            <div className="md:col-span-12">
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Catatan / Keterangan Mutasi
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  isStokMasukTab
                    ? 'Contoh: Restock dari distributor resmi Compass Bandung'
                    : 'Contoh: Retur cacat lem sol dari pelanggan / penyesuaian stock opname rak B2'
                }
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>
          </form>

          {/* Info Sisa Stok Varian & Preview Hasil */}
          {selectedOption && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600">
              <span>
                Varian aktif: <strong className="text-slate-800">{selectedOption.productName}</strong>{' '}
                (Uk. {selectedOption.size} / {selectedOption.color})
              </span>
              <span>
                Stok saat ini: <strong className="text-slate-800">{selectedOption.stock} psg</strong>
                {Number(qty) > 0 && (
                  <>
                    {' '}
                    → Estimasi setelah simpan:{' '}
                    <strong
                      className={
                        !isStokMasukTab &&
                        adjustDirection === 'kurang' &&
                        selectedOption.stock - Number(qty) < 0
                          ? 'text-rose-600'
                          : 'text-emerald-700'
                      }
                    >
                      {isStokMasukTab
                        ? selectedOption.stock + Number(qty)
                        : adjustDirection === 'tambah'
                        ? selectedOption.stock + Number(qty)
                        : selectedOption.stock - Number(qty)}{' '}
                      psg
                    </strong>
                  </>
                )}
              </span>
            </div>
          )}

          {/* Banner Sukses / Error */}
          {feedback && (
            <div
              className={`p-3 rounded-lg border flex items-start justify-between gap-2 text-xs ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              <div className="flex items-start gap-2">
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback.message}</span>
              </div>
              <button
                type="button"
                aria-label="Tutup pesan"
                onClick={() => setFeedback(null)}
                className="p-0.5 opacity-70 hover:opacity-100 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </section>
      )}

      {/* Tabel Riwayat Mutasi Stok */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-800">
              {activeTab === 'masuk'
                ? 'Riwayat Stok Masuk'
                : activeTab === 'retur'
                ? 'Riwayat Retur / Koreksi'
                : 'Semua Riwayat Mutasi Stok'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Menampilkan {filteredMutations.length} catatan mutasi barang
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            {activeTab === 'riwayat' && (
              <select
                value={historyTypeFilter}
                onChange={(e) => setHistoryTypeFilter(e.target.value)}
                className="px-3 py-2 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 focus:outline-none focus:border-[#F86C6B]"
              >
                <option value="all">Semua Tipe</option>
                <option value="Stok Masuk">Stok Masuk</option>
                <option value="Stok Keluar">Stok Keluar</option>
                <option value="Retur / Koreksi">Retur / Koreksi</option>
              </select>
            )}

            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari produk, SKU, keterangan..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#F86C6B]"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">Tanggal</th>
                <th className="py-3.5 px-5">SKU / Varian</th>
                <th className="py-3.5 px-5 text-center">Tipe Mutasi</th>
                <th className="py-3.5 px-5 text-center">Jumlah</th>
                <th className="py-3.5 px-5">Keterangan</th>
                <th className="py-3.5 px-5">Petugas</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filteredMutations.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 px-5 text-center text-xs text-slate-400">
                    Tidak ada catatan mutasi yang sesuai.
                  </td>
                </tr>
              ) : (
                filteredMutations.map((mut) => {
                  const badgeStyle =
                    mut.type === 'Stok Masuk'
                      ? 'bg-emerald-100 text-emerald-700'
                      : mut.type === 'Retur / Koreksi'
                      ? 'bg-rose-100 text-rose-700'
                      : 'bg-amber-100 text-amber-700';

                  const isPositive = String(mut.qty).startsWith('+');

                  return (
                    <tr key={mut.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 px-5 text-xs text-slate-600 whitespace-nowrap">
                        {mut.date}
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-semibold text-slate-800">{mut.productName}</p>
                        <p className="text-xs font-mono text-slate-500">{mut.sku}</p>
                      </td>
                      <td className="py-4 px-5 text-center">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${badgeStyle}`}
                        >
                          {mut.type}
                        </span>
                      </td>
                      <td
                        className={`py-4 px-5 text-center font-bold whitespace-nowrap ${
                          isPositive ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {mut.qty} Pasang
                      </td>
                      <td className="py-4 px-5 text-slate-600">{mut.note}</td>
                      <td className="py-4 px-5 font-medium text-slate-700 whitespace-nowrap">
                        {mut.officer}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}