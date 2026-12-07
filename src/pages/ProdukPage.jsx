import { Plus, Search, Pencil, Eye, Trash2, Filter } from 'lucide-react';
import { shoeProducts, categories, brands, formatRupiah } from '../data/mockData';
import ProdukFormSection from '../components/produk/ProdukFormSection';

export default function ProdukPage() {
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
          {/* TODO: Tambahkan state & event handler buka modal tambah produk di sini */}
          <button
            type="button"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ Tambah Produk</span>
          </button>
        </div>

        {/* Bar Pencarian & Filter */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
          <div className="md:col-span-6 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            {/* TODO: Tambahkan state & event handler pencarian produk di sini */}
            <input
              type="text"
              placeholder="Cari kode SKU atau nama sepatu..."
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
          </div>

          <div className="md:col-span-3 relative">
            <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            {/* TODO: Tambahkan state & event handler filter kategori di sini */}
            <select
              defaultValue="all"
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
            {/* TODO: Tambahkan state & event handler filter merek di sini */}
            <select
              defaultValue="all"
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
      </section>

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
              {shoeProducts.map((product) => {
                const isOut = product.totalStock === 0;
                const isLow = product.totalStock > 0 && product.totalStock <= 5;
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
                    <td className="py-4 px-5 text-right text-slate-600">
                      {formatRupiah(product.buyPrice)}
                    </td>
                    <td className="py-4 px-5 text-right font-semibold text-slate-800">
                      {formatRupiah(product.sellPrice)}
                    </td>
                    <td className="py-4 px-5 text-center">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${badgeClass}`}>
                        {product.totalStock} Pasang
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex items-center justify-center gap-1.5">
                        {/* TODO: Tambahkan state & event handler lihat detail varian produk di sini */}
                        <button
                          type="button"
                          title="Detail Varian"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-800 cursor-pointer"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {/* TODO: Tambahkan state & event handler edit produk di sini */}
                        <button
                          type="button"
                          title="Edit Produk"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-amber-50 hover:text-amber-600 hover:border-amber-200 cursor-pointer"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        {/* TODO: Tambahkan state & event handler hapus produk di sini */}
                        <button
                          type="button"
                          title="Hapus Produk"
                          className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Komponen Pratinjau Form Tambah / Edit Produk & Sub-tabel Varian */}
      <ProdukFormSection />
    </div>
  );
}
