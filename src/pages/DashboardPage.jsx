import {
  TrendingUp,
  Receipt,
  Layers,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Award,
} from 'lucide-react';
import {
  formatRupiah,
  weeklySales,
  topProducts,
  lowStockVariants,
} from '../data/mockData';

const kpiCards = [
  {
    title: 'Total Penjualan Hari Ini',
    value: formatRupiah(6420000),
    trend: '+14,2% dari kemarin',
    icon: TrendingUp,
    iconBg: 'bg-rose-50 text-[#F86C6B]',
    badgeClass: 'bg-emerald-100 text-emerald-700',
  },
  {
    title: 'Jumlah Transaksi',
    value: '12 Transaksi',
    trend: 'Rata-rata Rp 535.000',
    icon: Receipt,
    iconBg: 'bg-slate-100 text-slate-700',
    badgeClass: 'bg-emerald-100 text-emerald-700',
  },
  {
    title: 'Total Varian Sepatu',
    value: '142 Varian',
    trend: '8 model & 5 merek aktif',
    icon: Layers,
    iconBg: 'bg-slate-100 text-slate-700',
    badgeClass: 'bg-slate-100 text-slate-600',
  },
  {
    title: 'Peringatan Stok Minimum',
    value: '5 Varian',
    trend: 'Perlu segera restock',
    icon: AlertTriangle,
    iconBg: 'bg-amber-50 text-amber-600',
    badgeClass: 'bg-amber-100 text-amber-700',
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 4 Kartu KPI Ringkasan */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-xl border border-slate-200 p-5 flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">{card.title}</p>
                  <h3 className="text-2xl font-bold text-slate-800 mt-1.5 tracking-tight">
                    {card.value}
                  </h3>
                </div>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${card.iconBg}`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${card.badgeClass}`}>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  {card.trend}
                </span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Grafik Batang Penjualan 7 Hari Terakhir + Varian Stok Menipis */}
      <section className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Grafik Batang CSS/Tailwind Statis */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-slate-200 p-6 flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#F86C6B]" />
                <h3 className="text-base font-bold text-slate-800">
                  Grafik Penjualan 7 Hari Terakhir
                </h3>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Periode 01 Des – 07 Des 2026 • Total Mingguan: {formatRupiah(44470000)}
              </p>
            </div>
            {/* TODO: Tambahkan state & event handler filter periode grafik di sini */}
            <select
              defaultValue="7days"
              className="px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 text-xs font-medium text-slate-700 focus:outline-none focus:border-[#F86C6B]"
            >
              <option value="7days">7 Hari Terakhir</option>
              <option value="30days">30 Hari Terakhir</option>
            </select>
          </div>

          {/* Area Bar Chart Statis */}
          <div className="relative pt-4">
            {/* Garis Grid Horizontal */}
            <div className="grid grid-cols-7 gap-3 sm:gap-5 items-end h-60 px-2 pb-2 border-b border-slate-200">
              {weeklySales.map((item) => {
                const isToday = item.day === 'Sen';
                return (
                  <div key={item.day} className="flex flex-col items-center justify-end h-full group">
                    <span className="text-[11px] font-semibold text-slate-500 mb-1.5">
                      {(item.amount / 1000000).toFixed(1)}jt
                    </span>
                    <div className="w-full max-w-[44px] flex-1 flex items-end justify-center">
                      <div
                        style={{ height: `${item.heightPercent}%` }}
                        className={`w-full rounded-t-lg transition-all ${
                          isToday
                            ? 'bg-[#F86C6B] shadow-sm'
                            : 'bg-slate-200 group-hover:bg-[#F86C6B]/70'
                        }`}
                        title={`${item.fullDate}: ${formatRupiah(item.amount)} (${item.transactions} transaksi)`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Label Sumbu X */}
            <div className="grid grid-cols-7 gap-3 sm:gap-5 px-2 pt-3 text-center">
              {weeklySales.map((item) => {
                const isToday = item.day === 'Sen';
                return (
                  <div key={item.day}>
                    <p
                      className={`text-xs font-semibold ${
                        isToday ? 'text-[#F86C6B]' : 'text-slate-700'
                      }`}
                    >
                      {item.day}
                    </p>
                    <p className="text-[11px] text-slate-400">{item.fullDate}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Kartu Daftar Varian Stok Menipis */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              <h3 className="text-base font-bold text-slate-800">Varian Stok Menipis</h3>
            </div>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
              ≤ 5 Pasang
            </span>
          </div>

          <div className="space-y-3 flex-1">
            {lowStockVariants.map((variant) => {
              const isOut = variant.stock === 0;
              return (
                <div
                  key={`${variant.sku}-${variant.size}`}
                  className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-slate-800 truncate">{variant.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Ukuran {variant.size} • {variant.color}
                    </p>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5">{variant.sku}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${
                        isOut
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {isOut ? 'Stok Habis' : `Sisa ${variant.stock}`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TODO: Tambahkan state & event handler navigasi ke halaman Inventori di sini */}
          <button
            type="button"
            className="mt-4 w-full py-2.5 px-4 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            Kelola Restock di Inventori
          </button>
        </div>
      </section>

      {/* Tabel Ringkas Produk Terlaris */}
      <section className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#F86C6B]" />
            <h3 className="text-base font-bold text-slate-800">Produk Terlaris Bulan Ini</h3>
          </div>
          {/* TODO: Tambahkan state & event handler lihat semua laporan produk di sini */}
          <button
            type="button"
            className="text-xs font-semibold text-[#F86C6B] hover:text-[#E55A59] cursor-pointer"
          >
            Lihat Detail Laporan →
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-6">Peringkat</th>
                <th className="py-3.5 px-6">Nama Sepatu</th>
                <th className="py-3.5 px-6">Merek</th>
                <th className="py-3.5 px-6">Warna Favorit</th>
                <th className="py-3.5 px-6 text-right">Terjual</th>
                <th className="py-3.5 px-6 text-right">Total Omzet</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {topProducts.map((item) => (
                <tr key={item.rank} className="hover:bg-slate-50/80 transition-colors">
                  <td className="py-4 px-6">
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold ${
                        item.rank === 1
                          ? 'bg-[#F86C6B] text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      #{item.rank}
                    </span>
                  </td>
                  <td className="py-4 px-6 font-semibold text-slate-800">{item.name}</td>
                  <td className="py-4 px-6 text-slate-600">{item.brand}</td>
                  <td className="py-4 px-6 text-slate-600">{item.color}</td>
                  <td className="py-4 px-6 text-right font-semibold text-slate-800">
                    {item.soldQty} Pasang
                  </td>
                  <td className="py-4 px-6 text-right font-bold text-slate-800">
                    {formatRupiah(item.revenue)}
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
