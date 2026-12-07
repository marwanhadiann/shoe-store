import { ArrowDownToLine, RotateCcw, History, Save, Search } from 'lucide-react';
import { shoeProducts, stockMutations } from '../data/mockData';

export default function InventoriPage() {
  return (
    <div className="space-y-6">
      {/* Tab Navigasi UI Inventori */}
      <div className="bg-white rounded-xl border border-slate-200 p-2 inline-flex flex-wrap gap-1.5">
        {/* TODO: Tambahkan state & event handler pindah tab Stok Masuk di sini */}
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F86C6B] text-white text-sm font-semibold shadow-sm cursor-pointer"
        >
          <ArrowDownToLine className="w-4 h-4" />
          <span>Stok Masuk</span>
        </button>

        {/* TODO: Tambahkan state & event handler pindah tab Retur / Koreksi Stok di sini */}
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Retur / Koreksi Stok</span>
        </button>

        {/* TODO: Tambahkan state & event handler pindah tab Riwayat Mutasi di sini */}
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 text-sm font-medium cursor-pointer"
        >
          <History className="w-4 h-4" />
          <span>Riwayat Mutasi</span>
        </button>
      </div>

      {/* Card Form Pencatatan Stok Masuk / Retur */}
      <section className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="mb-5">
          <h3 className="text-base font-bold text-slate-800">
            Form Pencatatan Stok Masuk &amp; Koreksi
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Catat penambahan stok dari supplier, retur pelanggan, atau penyesuaian stock opname.
          </p>
        </div>

        {/* TODO: Tambahkan state & event handler submit form mutasi stok di sini */}
        <form className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          <div className="md:col-span-5">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Pilih Produk &amp; Varian (Ukuran / Warna)
            </label>
            {/* TODO: Tambahkan state & event handler pilih produk/varian di sini */}
            <select
              defaultValue="CMP-GZL-LOW-HTM-40"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            >
              {shoeProducts.map((p) => (
                <option key={p.id} value={`${p.sku}-${p.selectedSize}`}>
                  {p.name} — Uk. {p.selectedSize} / {p.color} (Sisa: {p.totalStock})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Tipe Mutasi
            </label>
            {/* TODO: Tambahkan state & event handler pilih tipe mutasi di sini */}
            <select
              defaultValue="Stok Masuk"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            >
              <option value="Stok Masuk">Stok Masuk (Restock)</option>
              <option value="Retur / Koreksi">Retur / Koreksi Stok</option>
              <option value="Stok Keluar">Stok Keluar (Non-Kasir)</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Jumlah (Qty)
            </label>
            {/* TODO: Tambahkan state & event handler input qty mutasi di sini */}
            <input
              type="number"
              defaultValue="10"
              min="1"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
          </div>

          <div className="md:col-span-2">
            {/* TODO: Tambahkan state & event handler simpan mutasi stok di sini */}
            <button
              type="button"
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
            {/* TODO: Tambahkan state & event handler input catatan mutasi di sini */}
            <input
              type="text"
              defaultValue="Restock barang datang dari distributor resmi Compass Bandung"
              placeholder="Contoh: Restock supplier, retur cacat lem, atau hasil stock opname..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
          </div>
        </form>
      </section>

      {/* Tabel Riwayat Mutasi Stok */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-800">Riwayat Mutasi Stok</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Log pergerakan keluar-masuk barang beserta nama petugas pencatat
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            {/* TODO: Tambahkan state & event handler pencarian riwayat mutasi di sini */}
            <input
              type="text"
              placeholder="Cari SKU atau keterangan..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#F86C6B]"
            />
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
              {stockMutations.map((mut) => {
                const badgeStyle =
                  mut.type === 'Stok Masuk'
                    ? 'bg-emerald-100 text-emerald-700'
                    : mut.type === 'Retur / Koreksi'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-amber-100 text-amber-700';

                return (
                  <tr key={mut.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-5 text-xs text-slate-600 whitespace-nowrap">{mut.date}</td>
                    <td className="py-4 px-5">
                      <p className="font-semibold text-slate-800">{mut.productName}</p>
                      <p className="text-xs font-mono text-slate-500">{mut.sku}</p>
                    </td>
                    <td className="py-4 px-5 text-center">
                      <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${badgeStyle}`}>
                        {mut.type}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-center font-bold text-slate-800">
                      {mut.qty} Pasang
                    </td>
                    <td className="py-4 px-5 text-slate-600">{mut.note}</td>
                    <td className="py-4 px-5 font-medium text-slate-700 whitespace-nowrap">
                      {mut.officer}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
