import {
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  UserCheck,
  Percent,
  Wallet,
  Printer,
  Filter,
} from 'lucide-react';
import {
  shoeProducts,
  categories,
  brands,
  customers,
  cartItems,
  cartSummary,
  formatRupiah,
} from '../data/mockData';
import NotaPreviewCard from '../components/kasir/NotaPreviewCard';

export default function KasirPage() {
  return (
    <div className="flex flex-col xl:flex-row gap-6 items-start">
      {/* KOLOM KIRI (65%): Pencarian, Filter & Katalog Grid Sepatu */}
      <section className="w-full xl:w-[65%] space-y-5">
        {/* Bar Pencarian & Filter */}
        <div className="bg-white rounded-xl border border-slate-200 p-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {/* TODO: Tambahkan state & event handler pencarian kode SKU/nama sepatu di sini */}
              <input
                type="text"
                placeholder="Cari kode SKU atau nama sepatu (cth: Compass, CMP-GZL)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>

            <div className="md:col-span-3 relative">
              <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              {/* TODO: Tambahkan state & event handler filter kategori di sini */}
              <select
                defaultValue="all"
                className="w-full pl-8 pr-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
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
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              >
                <option value="all">Semua Merek</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.name}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Grid Kartu Produk Sepatu */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {shoeProducts.map((product) => {
            const isOutOfStock = product.totalStock === 0;
            const isLowStock = product.totalStock > 0 && product.totalStock <= 5;

            return (
              <div
                key={product.id}
                className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  {/* Header Kartu: Merek, SKU & Badge Stok */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#F86C6B] bg-rose-50 px-2.5 py-0.5 rounded-md">
                      {product.brand}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                        isOutOfStock
                          ? 'bg-rose-100 text-rose-700'
                          : isLowStock
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-emerald-100 text-emerald-700'
                      }`}
                    >
                      {isOutOfStock ? 'Stok Habis' : `Stok: ${product.totalStock}`}
                    </span>
                  </div>

                  {/* Nama & Kategori */}
                  <h3 className="text-sm font-bold text-slate-800 leading-snug">{product.name}</h3>
                  <p className="text-[11px] font-mono text-slate-400 mt-0.5">{product.sku}</p>

                  {/* Indikator Warna */}
                  <div className="flex items-center gap-2 mt-3">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                      style={{ backgroundColor: product.colorHex }}
                    />
                    <span className="text-xs text-slate-600">Warna: {product.color}</span>
                  </div>

                  {/* Pilihan Pill Ukuran (38–42) */}
                  <div className="mt-3">
                    <p className="text-[11px] font-medium text-slate-500 mb-1.5">Pilih Ukuran:</p>
                    <div className="flex flex-wrap gap-1.5">
                      {product.variants.map((v) => {
                        const isSelected = v.size === product.selectedSize && v.stock > 0;
                        const isEmpty = v.stock === 0;
                        return (
                          /* TODO: Tambahkan state & event handler pilih ukuran sepatu di sini */
                          <button
                            key={v.size}
                            type="button"
                            disabled={isEmpty}
                            className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                              isEmpty
                                ? 'bg-slate-100 border-slate-200 text-slate-300 line-through cursor-not-allowed'
                                : isSelected
                                ? 'bg-[#F86C6B] border-[#F86C6B] text-white cursor-pointer'
                                : 'bg-white border-slate-200 text-slate-700 hover:border-[#F86C6B] cursor-pointer'
                            }`}
                          >
                            {v.size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Harga Jual & Tombol Tambah */}
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] text-slate-400">Harga Jual</p>
                    <p className="text-sm font-bold text-slate-800">
                      {formatRupiah(product.sellPrice)}
                    </p>
                  </div>

                  {/* TODO: Tambahkan state & event handler tambah item ke keranjang di sini */}
                  <button
                    type="button"
                    disabled={isOutOfStock}
                    className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                      isOutOfStock
                        ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                        : 'bg-[#F86C6B] hover:bg-[#E55A59] text-white cursor-pointer'
                    }`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* KOLOM KANAN (35%): Panel Keranjang Transaksi & Pratinjau Nota */}
      <aside className="w-full xl:w-[35%] space-y-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
          {/* Header Keranjang */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#F86C6B] flex items-center justify-center">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">Keranjang Transaksi</h3>
                <p className="text-[11px] text-slate-500">{cartSummary.invoiceNo}</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              3 Pasang
            </span>
          </div>

          {/* Pilihan Pelanggan (Opsional) */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
              <UserCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>Pelanggan (Opsional)</span>
            </label>
            {/* TODO: Tambahkan state & event handler pilih pelanggan di sini */}
            <select
              defaultValue="PLG-001"
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            >
              <option value="">Pelanggan Umum (Walk-in)</option>
              {customers.map((cust) => (
                <option key={cust.id} value={cust.id}>
                  {cust.name} — {cust.phone}
                </option>
              ))}
            </select>
          </div>

          {/* Daftar Item Terpilih */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Item Terpilih
            </p>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{item.name}</p>
                    <p className="text-xs text-slate-500">
                      {item.brand} • Ukuran {item.size} • {item.color}
                    </p>
                  </div>
                  {/* TODO: Tambahkan state & event handler hapus item dari keranjang di sini */}
                  <button
                    type="button"
                    aria-label="Hapus item"
                    className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between pt-1">
                  {/* Kontrol UI - 1 + */}
                  <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                    {/* TODO: Tambahkan state & event handler kurangi qty di sini */}
                    <button
                      type="button"
                      aria-label="Kurangi jumlah"
                      className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-l-lg cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 text-xs font-bold text-slate-800">{item.qty}</span>
                    {/* TODO: Tambahkan state & event handler tambah qty di sini */}
                    <button
                      type="button"
                      aria-label="Tambah jumlah"
                      className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-r-lg cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-sm font-bold text-slate-800">
                    {formatRupiah(item.qty * item.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input Diskon (Rp / %) */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
              <Percent className="w-3.5 h-3.5 text-slate-400" />
              <span>Diskon Transaksi</span>
            </label>
            <div className="flex gap-2">
              {/* TODO: Tambahkan state & event handler input nilai diskon di sini */}
              <input
                type="text"
                defaultValue="50000"
                placeholder="0"
                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
              {/* TODO: Tambahkan state & event handler tipe diskon Rp/% di sini */}
              <select
                defaultValue="rp"
                className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#F86C6B]"
              >
                <option value="rp">Rp</option>
                <option value="percent">%</option>
              </select>
            </div>
          </div>

          {/* Rincian Subtotal & Total Akhir */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Subtotal (3 pasang)</span>
              <span className="font-medium text-slate-700">{formatRupiah(cartSummary.subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>Diskon</span>
              <span className="font-medium text-[#F86C6B]">
                -{formatRupiah(cartSummary.discountAmount)}
              </span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
              <span className="text-sm font-bold text-slate-800">Total Akhir</span>
              <span className="text-lg font-extrabold text-[#F86C6B]">
                {formatRupiah(cartSummary.total)}
              </span>
            </div>
          </div>

          {/* Input Uang Bayar & Tampilan Kembalian */}
          <div className="space-y-3">
            <div>
              <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
                <Wallet className="w-3.5 h-3.5 text-slate-400" />
                <span>Uang Bayar (Tunai / Non-Tunai)</span>
              </label>
              {/* TODO: Tambahkan state & event handler input uang bayar di sini */}
              <input
                type="text"
                defaultValue="1050000"
                placeholder="Masukkan nominal bayar"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>

            <div className="flex items-center justify-between px-3.5 py-2.5 rounded-lg bg-emerald-50 border border-emerald-200">
              <span className="text-xs font-semibold text-emerald-700">Kembalian</span>
              <span className="text-sm font-bold text-emerald-700">
                {formatRupiah(cartSummary.changeAmount)}
              </span>
            </div>
          </div>

          {/* Tombol Simpan & Cetak Nota */}
          {/* TODO: Tambahkan state & event handler simpan transaksi & cetak nota di sini */}
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Simpan &amp; Cetak Nota</span>
          </button>
        </div>

        {/* Komponen Pratinjau Nota Belanja */}
        <NotaPreviewCard />
      </aside>
    </div>
  );
}
