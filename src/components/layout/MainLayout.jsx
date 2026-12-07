import Sidebar from './Sidebar';
import Navbar from './Navbar';

export default function MainLayout({
  children,
  activeMenu = 'Transaksi Kasir',
  pageTitle = 'Transaksi Kasir',
  pageSubtitle = 'Sistem Informasi & Point of Sale Toko Sepatu',
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex">
      {/* Sidebar Tetap di Kiri */}
      <Sidebar activeMenu={activeMenu} />

      {/* Area Konten Utama di Kanan (Dapat Di-scroll) */}
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <Navbar title={pageTitle} subtitle={pageSubtitle} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
