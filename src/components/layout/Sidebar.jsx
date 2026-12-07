import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Tags,
  Boxes,
  Users,
  FileBarChart,
  UserCog,
  LogOut,
  Footprints,
  ShieldCheck,
} from 'lucide-react';
import { storeInfo } from '../../data/mockData';

const navItems = [
  { label: 'Dashboard', icon: LayoutDashboard },
  { label: 'Transaksi Kasir', icon: ShoppingBag },
  { label: 'Produk & Varian', icon: Package },
  { label: 'Kategori & Merek', icon: Tags },
  { label: 'Inventori & Stok', icon: Boxes },
  { label: 'Data Pelanggan', icon: Users },
  { label: 'Laporan', icon: FileBarChart },
  { label: 'Manajemen User', icon: UserCog },
];

export default function Sidebar({ activeMenu = 'Transaksi Kasir' }) {
  return (
    <aside className="w-64 shrink-0 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      {/* Brand / Logo Toko Sepatu */}
      <div className="px-5 py-5 border-b border-slate-200 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[#F86C6B] text-white flex items-center justify-center shadow-sm shrink-0">
          <Footprints className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <h1 className="text-base font-bold text-slate-800 truncate leading-tight">
            {storeInfo.name}
          </h1>
          <p className="text-xs text-slate-500 truncate">{storeInfo.tagline}</p>
        </div>
      </div>

      {/* Indikator Role Aktif */}
      <div className="px-4 pt-4 pb-2">
        <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Mode Akses
            </span>
            <ShieldCheck className="w-4 h-4 text-[#F86C6B]" />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#F86C6B] text-white">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Admin / Kasir
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium bg-white border border-slate-200 text-slate-500">
              Pemilik Toko
            </span>
          </div>
        </div>
      </div>

      {/* Menu Navigasi Vertikal */}
      <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto" aria-label="Navigasi Utama">
        <p className="px-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Menu Utama
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.label === activeMenu;

          return (
            /* TODO: Tambahkan state & event handler navigasi di sini */
            <button
              key={item.label}
              type="button"
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#F86C6B] text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span className="truncate">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Tombol Logout */}
      <div className="p-4 border-t border-slate-200">
        {/* TODO: Tambahkan state & event handler logout di sini */}
        <button
          type="button"
          className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-rose-50 hover:text-[#F86C6B] hover:border-rose-200 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Keluar / Logout</span>
        </button>
      </div>
    </aside>
  );
}
