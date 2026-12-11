import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

export default function MainLayout({
  children,
  currentUser,
  activeMenu = "Dashboard",
  pageTitle = "Dashboard",
  pageSubtitle = "Sistem Informasi & Point of Sale Toko Sepatu",
  onSelectMenu,
  onLogout,
}) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex">
      {/* Sidebar Tetap di Kiri */}
      <Sidebar
        currentUser={currentUser}
        activeMenu={activeMenu}
        onLogout={onLogout}
        onSelectMenu={onSelectMenu}
      />

      {/* Area Konten Utama di Kanan (Dapat Di-scroll) */}
      <div className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <Navbar
          title={pageTitle}
          subtitle={pageSubtitle}
          currentUser={currentUser}
        />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
