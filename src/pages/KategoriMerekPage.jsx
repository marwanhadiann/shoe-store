import { Plus, Pencil, Trash2, Tag, Award } from 'lucide-react';
import { categories, brands } from '../data/mockData';

export default function KategoriMerekPage() {
  return (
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

        {/* Input Tambah Cepat Kategori */}
        <div className="p-5 bg-slate-50/70 border-b border-slate-200">
          <label className="block text-xs font-semibold text-slate-700 mb-2">
            Tambah Kategori Baru
          </label>
          <div className="flex gap-2">
            {/* TODO: Tambahkan state & event handler input nama kategori di sini */}
            <input
              type="text"
              placeholder="Contoh: Basket & Outdoor"
              className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
            {/* TODO: Tambahkan state & event handler tambah kategori cepat di sini */}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah</span>
            </button>
          </div>
        </div>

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
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-xs font-semibold text-slate-500">
                    {cat.id}
                  </td>
                  <td className="py-3.5 px-5">
                    <p className="font-semibold text-slate-800">{cat.name}</p>
                    <p className="text-xs text-slate-400">{cat.description}</p>
                  </td>
                  <td className="py-3.5 px-5 text-center">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                      {cat.totalProducts} Model
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center justify-center gap-1.5">
                      {/* TODO: Tambahkan state & event handler edit kategori di sini */}
                      <button
                        type="button"
                        aria-label="Edit kategori"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-amber-50 hover:text-amber-600 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      {/* TODO: Tambahkan state & event handler hapus kategori di sini */}
                      <button
                        type="button"
                        aria-label="Hapus kategori"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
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

        {/* Input Tambah Cepat Merek */}
        <div className="p-5 bg-slate-50/70 border-b border-slate-200">
          <label className="block text-xs font-semibold text-slate-700 mb-2">
            Tambah Merek Baru
          </label>
          <div className="flex gap-2">
            {/* TODO: Tambahkan state & event handler input nama merek di sini */}
            <input
              type="text"
              placeholder="Contoh: New Balance, Aerostreet"
              className="flex-1 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
            {/* TODO: Tambahkan state & event handler tambah merek cepat di sini */}
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold transition-colors cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah</span>
            </button>
          </div>
        </div>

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
              {brands.map((brand) => (
                <tr key={brand.id} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-3.5 px-5 font-mono text-xs font-semibold text-slate-500">
                    {brand.id}
                  </td>
                  <td className="py-3.5 px-5 font-semibold text-slate-800">{brand.name}</td>
                  <td className="py-3.5 px-5 text-slate-600">{brand.origin}</td>
                  <td className="py-3.5 px-5 text-center">
                    <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                      {brand.totalProducts} Model
                    </span>
                  </td>
                  <td className="py-3.5 px-5">
                    <div className="flex items-center justify-center gap-1.5">
                      {/* TODO: Tambahkan state & event handler edit merek di sini */}
                      <button
                        type="button"
                        aria-label="Edit merek"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-amber-50 hover:text-amber-600 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      {/* TODO: Tambahkan state & event handler hapus merek di sini */}
                      <button
                        type="button"
                        aria-label="Hapus merek"
                        className="p-1.5 rounded-lg border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
