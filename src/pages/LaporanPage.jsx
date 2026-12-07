import {
  Calendar,
  FileSpreadsheet,
  FileText,
  TrendingUp,
  Receipt,
  PackageCheck,
  Filter,
} from 'lucide-react';
import { salesTransactions, formatRupiah } from '../data/mockData';

export default function LaporanPage() {
  return (
    <div className="space-y-6">
      {/* Bar Filter Periode, Jenis Laporan & Tombol Export */}
      <section className="bg-white rounded-xl border border-slate-200 p-5">
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 flex-1">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Dari Tanggal
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                {/* TODO: Tambahkan state & event handler filter tanggal mulai di sini */}
                <input
                  type="date"
                  defaultValue="2026-12-01"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Sampai Tanggal
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                {/* TODO: Tambahkan state & event handler filter tanggal akhir di sini */}
                <input
                  type="date"
                  defaultValue="2026-12-07"
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Jenis Laporan
              </label>
              {/* TODO: Tambahkan state & event handler ubah jenis laporan di sini */}
              <select
                defaultValue="penjualan"
                className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
              >
                <option value="penjualan">Laporan Penjualan</option>
                <option value="stok">Laporan Kondisi Stok</option>
              </select>
            </div>

            <div className="flex items-end">
              {/* TODO: Tambahkan state & event handler terapkan filter laporan di sini */}
              <button
                type="button"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
              >
                <Filter className="w-4 h-4" />
                <span>Tampilkan Laporan</span>
              </button>
            </div>
          </div>

          {/* Tombol Export PDF & Excel */}
          <div className="flex items-center gap-2.5 shrink-0">
            {/* TODO: Tambahkan event handler export PDF di sini */}
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 text-sm font-semibold transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Export PDF</span>
            </button>
            {/* TODO: Tambahkan event handler export Excel di sini */}
            <button
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-sm font-semibold transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Export Excel</span>
            </button>
          </div>
        </div>
      </section>

      {/* 3 Kartu Ringkasan Periode */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Omzet Periode</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">{formatRupiah(44470000)}</h3>
            <p className="text-xs text-emerald-700 font-medium mt-1">
              Periode 01 – 07 Desember 2026
            </p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-rose-50 text-[#F86C6B] flex items-center justify-center shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Transaksi Berhasil</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">86 Transaksi</h3>
            <p className="text-xs text-slate-500 mt-1">1 transaksi retur / koreksi</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
            <Receipt className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Sepatu Terjual</p>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">107 Pasang</h3>
            <p className="text-xs text-slate-500 mt-1">Estimasi Margin Kotor: Rp 10.420.000</p>
          </div>
          <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
            <PackageCheck className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* Tabel Rincian Laporan */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Rincian Laporan Penjualan
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Menampilkan daftar transaksi penjualan dan status penyelesaian pada periode terpilih
            </p>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
            Menampilkan {salesTransactions.length} Data Terbaru
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">No. Nota</th>
                <th className="py-3.5 px-5">Tanggal &amp; Waktu</th>
                <th className="py-3.5 px-5">Pelanggan</th>
                <th className="py-3.5 px-5">Item Sepatu</th>
                <th className="py-3.5 px-5 text-center">Metode</th>
                <th className="py-3.5 px-5 text-right">Total Akhir</th>
                <th className="py-3.5 px-5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {salesTransactions.map((trx) => {
                const isDone = trx.status === 'Transaksi Selesai';
                return (
                  <tr key={trx.invoice} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-5 font-mono text-xs font-semibold text-slate-800 whitespace-nowrap">
                      {trx.invoice}
                    </td>
                    <td className="py-4 px-5 text-xs text-slate-600 whitespace-nowrap">
                      {trx.date}
                    </td>
                    <td className="py-4 px-5 font-medium text-slate-800 whitespace-nowrap">
                      {trx.customer}
                    </td>
                    <td className="py-4 px-5 text-slate-600">{trx.itemsSummary}</td>
                    <td className="py-4 px-5 text-center">
                      <span className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-100 text-slate-700">
                        {trx.payment}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-right font-bold text-slate-800 whitespace-nowrap">
                      {formatRupiah(trx.total)}
                    </td>
                    <td className="py-4 px-5 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                          isDone
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {trx.status}
                      </span>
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
