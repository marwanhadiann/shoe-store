import { Search, UserPlus, Phone, MapPin, ShoppingBag, Receipt } from 'lucide-react';
import { customers, formatRupiah } from '../data/mockData';

const selectedCustomer = customers[0];

export default function PelangganPage() {
  return (
    <div className="space-y-6">
      {/* Header & Pencarian Pelanggan */}
      <section className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          {/* TODO: Tambahkan state & event handler pencarian pelanggan di sini */}
          <input
            type="text"
            placeholder="Cari nama atau nomor telepon..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
          />
        </div>

        {/* TODO: Tambahkan state & event handler buka modal tambah pelanggan di sini */}
        <button
          type="button"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>+ Tambah Pelanggan</span>
        </button>
      </section>

      {/* Layout 2 Kolom: Tabel Pelanggan (Kiri) & Pratinjau Riwayat Pembelian (Kanan) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Tabel Data Pelanggan */}
        <section className="xl:col-span-8 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-800">Daftar Pelanggan Terdaftar</h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Klik baris pelanggan untuk melihat rincian riwayat transaksi
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              {customers.length} Pelanggan
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Nama Pelanggan</th>
                  <th className="py-3.5 px-5">No. Telepon</th>
                  <th className="py-3.5 px-5">Alamat</th>
                  <th className="py-3.5 px-5 text-center">Total Transaksi</th>
                  <th className="py-3.5 px-5 text-right">Total Belanja</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {customers.map((customer, index) => {
                  const isActiveRow = index === 0;
                  return (
                    /* TODO: Tambahkan state & event handler pilih pelanggan untuk pratinjau riwayat di sini */
                    <tr
                      key={customer.id}
                      className={`cursor-pointer transition-colors ${
                        isActiveRow ? 'bg-rose-50/60' : 'hover:bg-slate-50/80'
                      }`}
                    >
                      <td className="py-4 px-5">
                        <p className="font-semibold text-slate-800">{customer.name}</p>
                        <p className="text-xs font-mono text-slate-400">{customer.id}</p>
                      </td>
                      <td className="py-4 px-5 text-slate-600 whitespace-nowrap">
                        {customer.phone}
                      </td>
                      <td className="py-4 px-5 text-slate-600 max-w-xs">{customer.address}</td>
                      <td className="py-4 px-5 text-center">
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
                          {customer.totalTransactions}x
                        </span>
                      </td>
                      <td className="py-4 px-5 text-right font-bold text-slate-800 whitespace-nowrap">
                        {formatRupiah(customer.totalSpent)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Panel Pratinjau Riwayat Pembelian Pelanggan */}
        <aside className="xl:col-span-4 bg-white rounded-xl border border-slate-200 p-5 space-y-5">
          <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-200">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F86C6B]">
                Riwayat Pembelian Pelanggan
              </span>
              <h4 className="text-lg font-bold text-slate-800 mt-0.5">
                {selectedCustomer.name}
              </h4>
              <p className="text-xs text-slate-400">Bergabung sejak {selectedCustomer.joinedDate}</p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-700">
              Member Aktif
            </span>
          </div>

          <div className="space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{selectedCustomer.phone}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span>{selectedCustomer.address}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[11px] text-slate-500">Total Transaksi</p>
              <p className="text-base font-bold text-slate-800 mt-0.5">
                {selectedCustomer.totalTransactions} Transaksi
              </p>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <p className="text-[11px] text-slate-500">Akumulasi Belanja</p>
              <p className="text-base font-bold text-[#F86C6B] mt-0.5">
                {formatRupiah(selectedCustomer.totalSpent)}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-[#F86C6B]" />
              <h5 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Daftar Transaksi Terakhir
              </h5>
            </div>

            {selectedCustomer.purchaseHistory.map((trx) => (
              <div
                key={trx.invoice}
                className="p-3.5 rounded-xl border border-slate-200 bg-slate-50/60 space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-800">
                    <Receipt className="w-3.5 h-3.5 text-slate-400" />
                    {trx.invoice}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700">
                    {trx.status}
                  </span>
                </div>
                <p className="text-xs text-slate-600">{trx.items}</p>
                <div className="flex items-center justify-between pt-1 text-xs">
                  <span className="text-slate-400">{trx.date}</span>
                  <span className="font-bold text-slate-800">{formatRupiah(trx.total)}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
