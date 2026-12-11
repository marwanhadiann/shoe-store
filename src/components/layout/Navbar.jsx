import { CalendarDays, Bell } from 'lucide-react';

const getInitials = (fullname = '') => {
  return fullname
  .split(' ')
  .slice(0,2)
  .map((word) => word[0])
  .join('')
  .toUpperCase();
}

export default function Navbar({
  title = 'Transaksi Kasir',
  subtitle = 'Kelola operasional penjualan dan stok toko sepatu secara real-time',
  currentUser
}) {
  const formattedDate = new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  const initials = currentUser?.avatarInitials || getInitials(currentUser?.name)
  
  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between gap-4 shrink-0 sticky top-0 z-10">
      {/* Judul Halaman Aktif */}
      <div className="min-w-0">
        <h2 className="text-lg font-bold text-slate-800 truncate">{title}</h2>
        {subtitle && <p className="text-xs text-slate-500 truncate hidden sm:block">{subtitle}</p>}
      </div>

      {/* Tanggal & Profil Pengguna Login */}
      <div className="flex items-center gap-4 shrink-0">
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-600">
          <CalendarDays className="w-4 h-4 text-[#F86C6B]" />
          <span>{formattedDate}</span>
        </div>

        {/* TODO: Tambahkan state & event handler notifikasi di sini */}
        <button
          type="button"
          aria-label="Notifikasi"
          className="relative p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-800 transition-colors cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#F86C6B]" />
        </button>

        <div className="h-6 w-px bg-slate-200 hidden sm:block" />

        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-lg bg-[#F86C6B]/10 border border-[#F86C6B]/20 text-[#F86C6B] font-bold text-xs flex items-center justify-center">
            {initials}
          </div>
          <div className="hidden sm:block text-left leading-tight">
            <p className="text-sm font-semibold text-slate-800">{currentUser?.name}</p>
            <p className="text-xs text-slate-500">{currentUser?.role}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
