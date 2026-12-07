import { Plus, Trash2, Save, X, Layers } from 'lucide-react';

const sampleVariantRows = [
  { id: 1, size: '38', color: 'Hitam', initialStock: '4', minStock: '5' },
  { id: 2, size: '39', color: 'Hitam', initialStock: '6', minStock: '5' },
  { id: 3, size: '40', color: 'Hitam', initialStock: '8', minStock: '5' },
  { id: 4, size: '41', color: 'Navy', initialStock: '5', minStock: '5' },
];

export default function ProdukFormSection() {
  return (
    <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 bg-slate-50/60">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-100 text-[#F86C6B] mb-1">
            Pratinjau Form / Modal Tambah &amp; Edit Produk
          </span>
          <h3 className="text-base font-bold text-slate-800">
            Form Data Produk Sepatu &amp; Varian Ukuran
          </h3>
        </div>
        {/* TODO: Tambahkan state & event handler tutup form/modal produk di sini */}
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          <span>Tutup Pratinjau</span>
        </button>
      </div>

      {/* TODO: Tambahkan state & event handler submit form produk di sini */}
      <form className="p-6 space-y-6">
        {/* Informasi Dasar Produk */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Kode SKU Induk
            </label>
            {/* TODO: Tambahkan state & event handler input SKU di sini */}
            <input
              type="text"
              defaultValue="CMP-GZL-LOW-HTM"
              placeholder="Contoh: CMP-GZL-LOW-HTM"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Nama Model Sepatu
            </label>
            {/* TODO: Tambahkan state & event handler input nama sepatu di sini */}
            <input
              type="text"
              defaultValue="Compass Gazelle Low Black White"
              placeholder="Masukkan nama sepatu"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Kategori</label>
            {/* TODO: Tambahkan state & event handler pilih kategori di sini */}
            <select
              defaultValue="Sneakers Kasual"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            >
              <option value="Sneakers Kasual">Sneakers Kasual</option>
              <option value="High Top / Kanvas">High Top / Kanvas</option>
              <option value="Running & Olahraga">Running &amp; Olahraga</option>
              <option value="Lifestyle Retro">Lifestyle Retro</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Merek</label>
            {/* TODO: Tambahkan state & event handler pilih merek di sini */}
            <select
              defaultValue="Compass"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            >
              <option value="Compass">Compass</option>
              <option value="Ventela">Ventela</option>
              <option value="Nike">Nike</option>
              <option value="Adidas">Adidas</option>
              <option value="Converse">Converse</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Harga Beli (Rp)
              </label>
              {/* TODO: Tambahkan state & event handler harga beli di sini */}
              <input
                type="number"
                defaultValue="310000"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Harga Jual (Rp)
              </label>
              {/* TODO: Tambahkan state & event handler harga jual di sini */}
              <input
                type="number"
                defaultValue="408000"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>
          </div>
        </div>

        {/* Sub-Tabel Input Varian Ukuran, Warna, Stok Awal & Stok Minimum */}
        <div className="rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#F86C6B]" />
              <h4 className="text-sm font-bold text-slate-800">
                Daftar Varian Ukuran &amp; Warna
              </h4>
            </div>
            {/* TODO: Tambahkan state & event handler tambah baris varian di sini */}
            <button
              type="button"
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
                  <th className="py-3 px-4">Stok Awal (Pasang)</th>
                  <th className="py-3 px-4">Stok Minimum</th>
                  <th className="py-3 px-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {sampleVariantRows.map((row) => (
                  <tr key={row.id} className="bg-white">
                    <td className="py-2.5 px-4">
                      {/* TODO: Tambahkan state & event handler ukuran varian di sini */}
                      <select
                        defaultValue={row.size}
                        className="w-28 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-[#F86C6B]"
                      >
                        {['38', '39', '40', '41', '42', '43', '44'].map((sz) => (
                          <option key={sz} value={sz}>
                            {sz}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2.5 px-4">
                      {/* TODO: Tambahkan state & event handler warna varian di sini */}
                      <select
                        defaultValue={row.color}
                        className="w-36 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-[#F86C6B]"
                      >
                        {['Hitam', 'Putih', 'Navy', 'Cream'].map((clr) => (
                          <option key={clr} value={clr}>
                            {clr}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-2.5 px-4">
                      {/* TODO: Tambahkan state & event handler stok awal di sini */}
                      <input
                        type="number"
                        defaultValue={row.initialStock}
                        className="w-28 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
                      />
                    </td>
                    <td className="py-2.5 px-4">
                      {/* TODO: Tambahkan state & event handler stok minimum di sini */}
                      <input
                        type="number"
                        defaultValue={row.minStock}
                        className="w-28 px-3 py-1.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
                      />
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      {/* TODO: Tambahkan state & event handler hapus baris varian di sini */}
                      <button
                        type="button"
                        aria-label="Hapus varian"
                        className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tombol Simpan Form */}
        <div className="flex items-center justify-end gap-3 pt-2">
          {/* TODO: Tambahkan state & event handler batal/reset form produk di sini */}
          <button
            type="button"
            className="px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Batal
          </button>
          {/* TODO: Tambahkan state & event handler simpan produk & varian di sini */}
          <button
            type="button"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Produk &amp; Varian</span>
          </button>
        </div>
      </form>
    </section>
  );
}
