import { useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  Tag,
  Award,
  Check,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import ConfirmDeleteModal from '../components/common/ConfirmDeleteModal';

const getNextCode = (list = [], prefix) => {
  const maxNum = list.reduce((max, item) => {
    const parsed = parseInt(String(item.id).replace(`${prefix}-`, ''), 10);
    return Number.isNaN(parsed) ? max : Math.max(max, parsed);
  }, 0);
  return `${prefix}-${String(maxNum + 1).padStart(2, '0')}`;
};

export default function KategoriMerekPage({
  products = [],
  setProducts,
  categories = [],
  setCategories,
  brands = [],
  setBrands,
}) {
  // === STATE KATEGORI ===
  const [newCatName, setNewCatName] = useState('');
  const [newCatDesc, setNewCatDesc] = useState('');
  const [editingCatId, setEditingCatId] = useState(null);
  const [editCatName, setEditCatName] = useState('');
  const [editCatDesc, setEditCatDesc] = useState('');
  const [catFeedback, setCatFeedback] = useState(null);

  // === STATE MEREK ===
  const [newBrandName, setNewBrandName] = useState('');
  const [newBrandOrigin, setNewBrandOrigin] = useState('');
  const [editingBrandId, setEditingBrandId] = useState(null);
  const [editBrandName, setEditBrandName] = useState('');
  const [editBrandOrigin, setEditBrandOrigin] = useState('');
  const [brandFeedback, setBrandFeedback] = useState(null);

  // Satu state bersama untuk popup konfirmasi hapus kategori / merek
  // Format: null | { type: 'kategori' | 'merek', data: objek }
  const [deleteTarget, setDeleteTarget] = useState(null);

  const countProductsByCategory = (catName) =>
    products.filter((p) => p.category === catName).length;

  const countProductsByBrand = (brandName) =>
    products.filter((p) => p.brand === brandName).length;

  // === HANDLER KATEGORI ===
  const handleAddCategory = (e) => {
    e.preventDefault();
    setCatFeedback(null);

    if (typeof setCategories !== 'function') {
      setCatFeedback({ type: 'error', message: 'Prop setCategories belum terhubung dari App.jsx.' });
      return;
    }

    const trimmedName = newCatName.trim();
    if (!trimmedName) {
      setCatFeedback({ type: 'error', message: 'Nama kategori wajib diisi.' });
      return;
    }

    const isDuplicate = categories.some(
      (cat) => cat.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) {
      setCatFeedback({ type: 'error', message: `Kategori "${trimmedName}" sudah terdaftar.` });
      return;
    }

    const newCat = {
      id: getNextCode(categories, 'KAT'),
      name: trimmedName,
      description: newCatDesc.trim() || 'Pengelompokan model sepatu toko',
      totalProducts: 0,
    };

    setCategories((prev) => [...prev, newCat]);
    setNewCatName('');
    setNewCatDesc('');
    setCatFeedback({ type: 'success', message: `Kategori "${trimmedName}" berhasil ditambahkan.` });
  };

  const startEditCategory = (cat) => {
    setEditingCatId(cat.id);
    setEditCatName(cat.name);
    setEditCatDesc(cat.description || '');
    setDeleteTarget(null);
    setCatFeedback(null);
  };

  const cancelEditCategory = () => {
    setEditingCatId(null);
    setEditCatName('');
    setEditCatDesc('');
  };

  const handleSaveCategory = (oldCat) => {
    setCatFeedback(null);
    const trimmedName = editCatName.trim();
    if (!trimmedName) {
      setCatFeedback({ type: 'error', message: 'Nama kategori tidak boleh kosong.' });
      return;
    }

    const isDuplicate = categories.some(
      (cat) =>
        cat.id !== oldCat.id && cat.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) {
      setCatFeedback({ type: 'error', message: `Kategori "${trimmedName}" sudah digunakan.` });
      return;
    }

    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === oldCat.id
          ? {
              ...cat,
              name: trimmedName,
              description: editCatDesc.trim() || cat.description,
            }
          : cat
      )
    );

    if (typeof setProducts === 'function' && oldCat.name !== trimmedName) {
      setProducts((prev) =>
        prev.map((p) => (p.category === oldCat.name ? { ...p, category: trimmedName } : p))
      );
    }

    cancelEditCategory();
    setCatFeedback({ type: 'success', message: `Kategori "${trimmedName}" berhasil diperbarui.` });
  };

  const handleDeleteCategoryClick = (cat) => {
    setCatFeedback(null);
    const usedCount = countProductsByCategory(cat.name);
    if (usedCount > 0) {
      setCatFeedback({
        type: 'error',
        message: `Kategori "${cat.name}" tidak dapat dihapus karena masih digunakan oleh ${usedCount} produk.`,
      });
      return;
    }
    setDeleteTarget({ type: 'kategori', data: cat });
  };

  // === HANDLER MEREK ===
  const handleAddBrand = (e) => {
    e.preventDefault();
    setBrandFeedback(null);

    if (typeof setBrands !== 'function') {
      setBrandFeedback({ type: 'error', message: 'Prop setBrands belum terhubung dari App.jsx.' });
      return;
    }

    const trimmedName = newBrandName.trim();
    if (!trimmedName) {
      setBrandFeedback({ type: 'error', message: 'Nama merek wajib diisi.' });
      return;
    }

    const isDuplicate = brands.some(
      (b) => b.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) {
      setBrandFeedback({ type: 'error', message: `Merek "${trimmedName}" sudah terdaftar.` });
      return;
    }

    const newBrand = {
      id: getNextCode(brands, 'MRK'),
      name: trimmedName,
      origin: newBrandOrigin.trim() || 'Indonesia',
      totalProducts: 0,
    };

    setBrands((prev) => [...prev, newBrand]);
    setNewBrandName('');
    setNewBrandOrigin('');
    setBrandFeedback({ type: 'success', message: `Merek "${trimmedName}" berhasil ditambahkan.` });
  };

  const startEditBrand = (brand) => {
    setEditingBrandId(brand.id);
    setEditBrandName(brand.name);
    setEditBrandOrigin(brand.origin || '');
    setDeleteTarget(null);
    setBrandFeedback(null);
  };

  const cancelEditBrand = () => {
    setEditingBrandId(null);
    setEditBrandName('');
    setEditBrandOrigin('');
  };

  const handleSaveBrand = (oldBrand) => {
    setBrandFeedback(null);
    const trimmedName = editBrandName.trim();
    if (!trimmedName) {
      setBrandFeedback({ type: 'error', message: 'Nama merek tidak boleh kosong.' });
      return;
    }

    const isDuplicate = brands.some(
      (b) =>
        b.id !== oldBrand.id && b.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (isDuplicate) {
      setBrandFeedback({ type: 'error', message: `Merek "${trimmedName}" sudah digunakan.` });
      return;
    }

    setBrands((prev) =>
      prev.map((b) =>
        b.id === oldBrand.id
          ? {
              ...b,
              name: trimmedName,
              origin: editBrandOrigin.trim() || b.origin,
            }
          : b
      )
    );

    if (typeof setProducts === 'function' && oldBrand.name !== trimmedName) {
      setProducts((prev) =>
        prev.map((p) => (p.brand === oldBrand.name ? { ...p, brand: trimmedName } : p))
      );
    }

    cancelEditBrand();
    setBrandFeedback({ type: 'success', message: `Merek "${trimmedName}" berhasil diperbarui.` });
  };

  const handleDeleteBrandClick = (brand) => {
    setBrandFeedback(null);
    const usedCount = countProductsByBrand(brand.name);
    if (usedCount > 0) {
      setBrandFeedback({
        type: 'error',
        message: `Merek "${brand.name}" tidak dapat dihapus karena masih digunakan oleh ${usedCount} produk.`,
      });
      return;
    }
    setDeleteTarget({ type: 'merek', data: brand });
  };

  // Handler eksekusi tombol "Ya" pada popup konfirmasi hapus
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;

    if (deleteTarget.type === 'kategori') {
      const target = deleteTarget.data;
      setCategories((prev) => prev.filter((item) => item.id !== target.id));
      setCatFeedback({ type: 'success', message: `Kategori "${target.name}" berhasil dihapus.` });
    } else if (deleteTarget.type === 'merek') {
      const target = deleteTarget.data;
      setBrands((prev) => prev.filter((item) => item.id !== target.id));
      setBrandFeedback({ type: 'success', message: `Merek "${target.name}" berhasil dihapus.` });
    }

    setDeleteTarget(null);
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Kolom Kiri: Master Data Kategori */}
        <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#F86C6B] flex items-center justify-center">
                <Tag className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">Master Data Kategori</h3>
                <p className="text-xs text-slate-500">Pengelompokan model sepatu di toko</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              {categories.length} Kategori
            </span>
          </div>

          {/* Form Tambah Cepat Kategori */}
          <form
            onSubmit={handleAddCategory}
            className="p-5 bg-slate-50/70 border-b border-slate-200 space-y-2.5"
          >
            <label className="block text-xs font-semibold text-slate-700">
              Tambah Kategori Baru
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newCatName}
                onChange={(e) => {
                  setNewCatName(e.target.value);
                  setCatFeedback(null);
                }}
                placeholder="Contoh: Basket & Outdoor"
                className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah</span>
              </button>
            </div>
            <input
              type="text"
              value={newCatDesc}
              onChange={(e) => setNewCatDesc(e.target.value)}
              placeholder="Deskripsi singkat kategori (opsional)"
              className="w-full px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#F86C6B]"
            />

            {catFeedback && (
              <div
                className={`p-2.5 rounded-lg border flex items-center justify-between gap-2 text-xs ${
                  catFeedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-rose-50 border-rose-200 text-rose-700'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {catFeedback.type === 'success' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{catFeedback.message}</span>
                </div>
                <button
                  type="button"
                  aria-label="Tutup pesan"
                  onClick={() => setCatFeedback(null)}
                  className="opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </form>

          {/* Tabel Daftar Kategori */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-5">Kode</th>
                  <th className="py-3 px-5">Nama Kategori</th>
                  <th className="py-3 px-5 text-center">Jumlah Produk</th>
                  <th className="py-3 px-5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {categories.map((cat) => {
                  const isEditing = editingCatId === cat.id;
                  const liveCount = countProductsByCategory(cat.name);

                  return (
                    <tr key={cat.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-5 font-mono text-xs font-semibold text-slate-500">
                        {cat.id}
                      </td>
                      <td className="py-3.5 px-5">
                        {isEditing ? (
                          <div className="space-y-1.5">
                            <input
                              type="text"
                              value={editCatName}
                              onChange={(e) => setEditCatName(e.target.value)}
                              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F86C6B]"
                            />
                            <input
                              type="text"
                              value={editCatDesc}
                              onChange={(e) => setEditCatDesc(e.target.value)}
                              placeholder="Deskripsi"
                              className="w-full px-2.5 py-1 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#F86C6B]"
                            />
                          </div>
                        ) : (
                          <>
                            <p className="font-semibold text-slate-800">{cat.name}</p>
                            <p className="text-xs text-slate-400">{cat.description}</p>
                          </>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-center whitespace-nowrap">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                          {liveCount} Model
                        </span>
                      </td>
                      <td className="py-3.5 px-5">
                        {isEditing ? (
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Simpan kategori"
                              onClick={() => handleSaveCategory(cat)}
                              className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Batal edit kategori"
                              onClick={cancelEditCategory}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Edit kategori"
                              onClick={() => startEditCategory(cat)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-amber-50 hover:text-amber-600 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Hapus kategori"
                              onClick={() => handleDeleteCategoryClick(cat)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Kolom Kanan: Master Data Merek */}
        <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#F86C6B] flex items-center justify-center">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">Master Data Merek</h3>
                <p className="text-xs text-slate-500">Daftar merek sepatu lokal &amp; internasional</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              {brands.length} Merek
            </span>
          </div>

          {/* Form Tambah Cepat Merek */}
          <form
            onSubmit={handleAddBrand}
            className="p-5 bg-slate-50/70 border-b border-slate-200 space-y-2.5"
          >
            <label className="block text-xs font-semibold text-slate-700">
              Tambah Merek Baru
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={newBrandName}
                onChange={(e) => {
                  setNewBrandName(e.target.value);
                  setBrandFeedback(null);
                }}
                placeholder="Contoh: New Balance, Aerostreet"
                className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah</span>
              </button>
            </div>
            <input
              type="text"
              value={newBrandOrigin}
              onChange={(e) => setNewBrandOrigin(e.target.value)}
              placeholder="Asal negara (opsional, default: Indonesia)"
              className="w-full px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#F86C6B]"
            />

            {brandFeedback && (
              <div
                className={`p-2.5 rounded-lg border flex items-center justify-between gap-2 text-xs ${
                  brandFeedback.type === 'success'
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-rose-50 border-rose-200 text-rose-700'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  {brandFeedback.type === 'success' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{brandFeedback.message}</span>
                </div>
                <button
                  type="button"
                  aria-label="Tutup pesan"
                  onClick={() => setBrandFeedback(null)}
                  className="opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </form>

          {/* Tabel Daftar Merek */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3 px-5">Kode</th>
                  <th className="py-3 px-5">Nama Merek</th>
                  <th className="py-3 px-5">Asal</th>
                  <th className="py-3 px-5 text-center">Produk</th>
                  <th className="py-3 px-5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {brands.map((brand) => {
                  const isEditing = editingBrandId === brand.id;
                  const liveCount = countProductsByBrand(brand.name);

                  return (
                    <tr key={brand.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-5 font-mono text-xs font-semibold text-slate-500">
                        {brand.id}
                      </td>
                      <td className="py-3.5 px-5">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editBrandName}
                            onChange={(e) => setEditBrandName(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#F86C6B]"
                          />
                        ) : (
                          <span className="font-semibold text-slate-800">{brand.name}</span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-slate-600">
                        {isEditing ? (
                          <input
                            type="text"
                            value={editBrandOrigin}
                            onChange={(e) => setEditBrandOrigin(e.target.value)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#F86C6B]"
                          />
                        ) : (
                          brand.origin
                        )}
                      </td>
                      <td className="py-3.5 px-5 text-center whitespace-nowrap">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                          {liveCount} Model
                        </span>
                      </td>
                      <td className="py-3.5 px-5">
                        {isEditing ? (
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Simpan merek"
                              onClick={() => handleSaveBrand(brand)}
                              className="p-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Batal edit merek"
                              onClick={cancelEditBrand}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              aria-label="Edit merek"
                              onClick={() => startEditBrand(brand)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-amber-50 hover:text-amber-600 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              aria-label="Hapus merek"
                              onClick={() => handleDeleteBrandClick(brand)}
                              className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      {/* Popup Konfirmasi Hapus Kategori / Merek */}
      <ConfirmDeleteModal
        isOpen={Boolean(deleteTarget)}
        title={deleteTarget?.type === 'kategori' ? 'Hapus Kategori' : 'Hapus Merek'}
        itemLabel={deleteTarget?.type === 'kategori' ? 'kategori' : 'merek'}
        itemName={deleteTarget?.data?.name || ''}
        itemDetail={deleteTarget?.data ? `Kode: ${deleteTarget.data.id}` : ''}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeleteTarget(null)}
      />
    </>
  );
}