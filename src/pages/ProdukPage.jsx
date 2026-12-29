import { useRef, useState } from 'react';
import {
  Plus,
  Search,
  Pencil,
  Eye,
  Trash2,
  Filter,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';
import { formatRupiah } from '../data/mockData';
import ProdukFormSection from '../components/produk/ProdukFormSection';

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

const getNextProductId = (productsList = []) => {
  const maxIdNum = productsList.reduce((max, item) => {
    const parsed = parseInt(String(item.id).replace('PRD-', ''), 10);
    return Number.isNaN(parsed) ? max : Math.max(max, parsed);
  }, 0);
  return `PRD-${String(maxIdNum + 1).padStart(3, '0')}`;
};

const getNextMutationStart = (mutationsList = []) => {
  return mutationsList.reduce((max, mut) => {
    const parsed = parseInt(String(mut.id).replace('MUT-', ''), 10);
    return Number.isNaN(parsed) ? max : Math.max(max, parsed);
  }, 0);
};

export default function ProdukPage({
  currentUser,
  products = [],
  setProducts,
  categories = [],
  brands = [],
  setStockMutations,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');

  // Kontrol form tambah/edit: null | 'add' | 'edit'
  const [formMode, setFormMode] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);

  // Modal detail varian & konfirmasi hapus inline
  const [detailProductId, setDetailProductId] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const [feedback, setFeedback] = useState(null);
  const formContainerRef = useRef(null);

  const hasActiveFilter =
    searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedBrand !== 'all';

  const filteredProducts = products.filter((product) => {
    const keyword = searchQuery.trim().toLowerCase();
    const matchSearch =
      keyword === '' ||
      (product.name || '').toLowerCase().includes(keyword) ||
      (product.sku || '').toLowerCase().includes(keyword) ||
      (product.brand || '').toLowerCase().includes(keyword) ||
      (product.color || '').toLowerCase().includes(keyword);

    const matchCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchBrand = selectedBrand === 'all' || product.brand === selectedBrand;

    return matchSearch && matchCategory && matchBrand;
  });

  // Ambil objek detail langsung dari state products agar angka stok selalu real-time
  const detailProduct = products.find((p) => p.id === detailProductId) || null;

  const scrollToForm = () => {
    setTimeout(() => {
      formContainerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleOpenAddForm = () => {
    setEditingProduct(null);
    setFormMode('add');
    setFeedback(null);
    scrollToForm();
  };

  const handleOpenEditForm = (product) => {
    setEditingProduct(product);
    setFormMode('edit');
    setConfirmDeleteId(null);
    setFeedback(null);
    scrollToForm();
  };

  const handleCloseForm = () => {
    setFormMode(null);
    setEditingProduct(null);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
  };

  const handleSaveProduct = (payload) => {
    if (typeof setProducts !== 'function') {
      setFeedback({
        type: 'error',
        message: 'Prop setProducts belum terhubung dari App.jsx.',
      });
      return;
    }

    const officerName = currentUser?.name || 'Admin';
    const nowFormatted = formatNowDateTime();

    if (formMode === 'add') {
      const newProduct = {
        id: getNextProductId(products),
        ...payload,
      };

      // Taruh produk baru di paling atas tabel agar langsung terlihat
      setProducts((prev) => [newProduct, ...prev]);

      // Catat stok awal tiap varian (> 0) sebagai riwayat Stok Masuk
      if (typeof setStockMutations === 'function') {
        const stockedVariants = payload.variants.filter((v) => v.stock > 0);
        if (stockedVariants.length > 0) {
          setStockMutations((prevMutations) => {
            const startId = getNextMutationStart(prevMutations);
            const logs = stockedVariants.map((v, idx) => ({
              id: `MUT-${String(startId + idx + 1).padStart(3, '0')}`,
              date: nowFormatted,
              sku: `${payload.sku} (Uk. ${v.size} / ${v.color})`,
              productName: payload.name,
              type: 'Stok Masuk',
              qty: `+${v.stock}`,
              note: 'Stok awal pendaftaran produk baru',
              officer: officerName,
            }));
            return [...logs, ...prevMutations];
          });
        }
      }

      setFeedback({
        type: 'success',
        message: `Produk "${payload.name}" (${newProduct.id}) berhasil ditambahkan dengan ${payload.variants.length} varian ukuran.`,
      });
    } else if (formMode === 'edit' && editingProduct) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id ? { ...item, ...payload } : item
        )
      );

      // Jika ada selisih stok saat edit produk, catat ke Riwayat Mutasi sebagai Retur / Koreksi
      if (typeof setStockMutations === 'function') {
        const diffLogs = [];
        for (const newVar of payload.variants) {
          const oldVar = editingProduct.variants.find((v) => v.size === newVar.size);
          const oldStock = oldVar ? oldVar.stock : 0;
          const diff = newVar.stock - oldStock;
          if (diff !== 0) {
            diffLogs.push({
              sku: `${payload.sku} (Uk. ${newVar.size} / ${newVar.color})`,
              productName: payload.name,
              type: 'Retur / Koreksi',
              qty: diff > 0 ? `+${diff}` : String(diff),
              note: 'Penyesuaian stok dari Edit Data Produk',
              officer: officerName,
            });
          }
        }

        if (diffLogs.length > 0) {
          setStockMutations((prevMutations) => {
            const startId = getNextMutationStart(prevMutations);
            const formattedLogs = diffLogs.map((log, idx) => ({
              id: `MUT-${String(startId + idx + 1).padStart(3, '0')}`,
              date: nowFormatted,
              ...log,
            }));
            return [...formattedLogs, ...prevMutations];
          });
        }
      }

      setFeedback({
        type: 'success',
        message: `Perubahan produk "${payload.name}" berhasil disimpan.`,
      });
    }

    handleCloseForm();
  };

  const handleConfirmDelete = (product) => {
    if (typeof setProducts !== 'function') return;

    setProducts((prev) => prev.filter((item) => item.id !== product.id));
    if (detailProductId === product.id) setDetailProductId(null);
    if (editingProduct?.id === product.id) handleCloseForm();
    setConfirmDeleteId(null);
    setFeedback({
      type: 'success',
      message: `Produk "${product.name}" (${product.sku}) berhasil dihapus.`,
    });
  };

  return (
    <div className="space-y-6">
      {/* Header Aksi & Pencarian */}
      <section className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-800">Daftar Master Produk Sepatu</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Kelola data produk induk, harga beli/jual, dan total stok seluruh varian ukuran.
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenAddForm}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Produk</span>
          </button>
        </div>

        {/* Bar Pencarian & Filter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari kode SKU, nama sepatu, merek, atau warna..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
          </div>

          <div className="md:col-span-3 relative">
            <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full pl-8 pr-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:border-[#F86C6B]"
            >
              <option value="all">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:border-[#F86C6B]"
            >
              <option value="all">Semua Merek</option>
              {brands.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Menampilkan <strong className="text-slate-700">{filteredProducts.length}</strong> dari{' '}
            <strong className="text-slate-700">{products.length}</strong> model sepatu
          </span>
          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1 font-semibold text-[#F86C6B] hover:text-[#E55A59] cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>
      </section>

      {/* Banner Sukses / Error */}
      {feedback && (
        <div
          className={`p-3.5 rounded-xl border flex items-center justify-between gap-2 text-sm ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
              : 'bg-rose-50 border-rose-200 text-rose-700'
          }`}
        >
          <div className="flex items-center gap-2">
            {feedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            aria-label="Tutup pesan"
            onClick={() => setFeedback(null)}
            className="p-0.5 opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Tabel Produk */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">Kode SKU</th>
                <th className="py-3.5 px-5">Nama Sepatu</th>
                <th className="py-3.5 px-5">Kategori</th>
                <th className="py-3.5 px-5">Merek</th>
                <th className="py-3.5 px-5 text-right">Harga Beli</th>
                <th className="py-3.5 px-5 text-right">Harga Jual</th>
                <th className="py-3.5 px-5 text-center">Total Stok Varian</th>
                <th className="py-3.5 px-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {filteredProducts.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-10 px-5 text-center text-xs text-slate-400">
                    Tidak ada produk sepatu yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredProducts.map((product) => {
                  const minThreshold = product.minStock ?? 5;
                  const isOut = product.totalStock === 0;
                  const isLow = product.totalStock > 0 && product.totalStock <= minThreshold;
                  const badgeClass = isOut
                    ? 'bg-rose-100 text-rose-700'
                    : isLow
                    ? 'bg-amber-100 text-amber-700'
                    : 'bg-emerald-100 text-emerald-700';

                  return (
                    <tr key={product.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 px-5 font-mono text-xs font-semibold text-slate-600">
                        {product.sku}
                      </td>
                      <td className="py-4 px-5">
                        <p className="font-semibold text-slate-800">{product.name}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-slate-300"
                            style={{ backgroundColor: product.colorHex }}
                          />
                          <span className="text-xs text-slate-500">
                            {product.color} • {product.variants.length} ukuran
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-slate-600">{product.category}</td>
                      <td className="py-4 px-5 font-medium text-slate-700">{product.brand}</td>
                      <td className="py-4 px-5 text-right text-slate-600 whitespace-nowrap">
                        {formatRupiah(product.buyPrice)}
                      </td>
                      <td className="py-4 px-5 text-right font-semibold text-slate-800 whitespace-nowrap">
                        {formatRupiah(product.sellPrice)}
                      </td>
                      <td className="py-4 px-5 text-center whitespace-nowrap">
                        <span
                          className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${badgeClass}`}
                        >
                          {product.totalStock} Pasang
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        {confirmDeleteId === product.id ? (
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleConfirmDelete(product)}
                              className="px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold cursor-pointer"
                            >
                              Ya
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(null)}
                              className="px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 text-xs font-semibold hover:bg-slate-50 cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              title="Detail Varian"
                              onClick={() => setDetailProductId(product.id)}
                              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              title="Edit Produk"
                              onClick={() => handleOpenEditForm(product)}
                              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-200 cursor-pointer"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              title="Hapus Produk"
                              onClick={() => setConfirmDeleteId(product.id)}
                              className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Form Tambah / Edit Produk & Sub-tabel Varian (muncul saat diklik) */}
      {formMode && (
        <div ref={formContainerRef} className="scroll-mt-20">
          <ProdukFormSection
            key={editingProduct ? editingProduct.id : 'new'}
            mode={formMode}
            initialData={editingProduct}
            categories={categories}
            brands={brands}
            existingProducts={products}
            onSave={handleSaveProduct}
            onClose={handleCloseForm}
          />
        </div>
      )}

      {/* Modal Detail Varian Produk */}
      {detailProduct && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4"
          onClick={() => setDetailProductId(null)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono font-semibold text-[#F86C6B]">
                  {detailProduct.sku}
                </p>
                <h4 className="text-lg font-bold text-slate-800">{detailProduct.name}</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {detailProduct.category} • {detailProduct.brand} • Warna {detailProduct.color}
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup detail"
                onClick={() => setDetailProductId(null)}
                className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Ringkasan Harga & Margin */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-medium text-slate-500">Harga Beli</p>
                  <p className="text-sm font-bold text-slate-800 mt-0.5">
                    {formatRupiah(detailProduct.buyPrice)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-[11px] font-medium text-slate-500">Harga Jual</p>
                  <p className="text-sm font-bold text-[#F86C6B] mt-0.5">
                    {formatRupiah(detailProduct.sellPrice)}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-[11px] font-medium text-emerald-700">Margin / Pasang</p>
                  <p className="text-sm font-bold text-emerald-800 mt-0.5">
                    {formatRupiah(detailProduct.sellPrice - detailProduct.buyPrice)}
                  </p>
                </div>
              </div>

              {/* Tabel Stok per Ukuran */}
              <div className="rounded-xl border border-slate-200 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
                      <th className="py-3 px-4">Ukuran (EU)</th>
                      <th className="py-3 px-4">Warna</th>
                      <th className="py-3 px-4 text-center">Sisa Stok</th>
                      <th className="py-3 px-4 text-center">Stok Min.</th>
                      <th className="py-3 px-4 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-sm">
                    {detailProduct.variants.map((v) => {
                      const varMin = v.minStock ?? detailProduct.minStock ?? 5;
                      const varStatus =
                        v.stock === 0
                          ? 'Stok Habis'
                          : v.stock <= varMin
                          ? 'Stok Menipis'
                          : 'Stok Aman';
                      const varBadge =
                        v.stock === 0
                          ? 'bg-rose-100 text-rose-700'
                          : v.stock <= varMin
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700';

                      return (
                        <tr key={v.size}>
                          <td className="py-3 px-4 font-bold text-slate-800">Uk. {v.size}</td>
                          <td className="py-3 px-4 text-slate-600">
                            {v.color || detailProduct.color}
                          </td>
                          <td className="py-3 px-4 text-center font-semibold text-slate-800">
                            {v.stock} Pasang
                          </td>
                          <td className="py-3 px-4 text-center text-slate-500">{varMin}</td>
                          <td className="py-3 px-4 text-center">
                            <span
                              className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold ${varBadge}`}
                            >
                              {varStatus}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}