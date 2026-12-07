import MainLayout from "./components/layout/MainLayout";

// Daftar import seluruh halaman aplikasi (siap disambungkan ke react-router-dom)
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import KasirPage from "./pages/KasirPage";
import ProdukPage from "./pages/ProdukPage";
import KategoriMerekPage from "./pages/KategoriMerekPage";
import InventoriPage from "./pages/InventoriPage";
import PelangganPage from "./pages/PelangganPage";
import LaporanPage from "./pages/LaporanPage";
import UserPage from "./pages/UserPage";

// Peta halaman statis untuk mempermudah pratinjau halaman atau integrasi router nanti
const PAGE_MAP = {
  Login: {
    component: LoginPage,
    title: "Login Sistem",
    subtitle: "Autentikasi pengguna toko sepatu",
  },
  Dashboard: {
    component: DashboardPage,
    title: "Dashboard",
    subtitle: "Ringkasan penjualan, transaksi, dan peringatan stok minimum",
  },
  "Transaksi Kasir": {
    component: KasirPage,
    title: "Transaksi Kasir",
    subtitle: "Point of Sale (POS) & pratinjau nota belanja",
  },
  "Produk & Varian": {
    component: ProdukPage,
    title: "Produk & Varian",
    subtitle: "Kelola master sepatu, harga, dan stok varian ukuran",
  },
  "Kategori & Merek": {
    component: KategoriMerekPage,
    title: "Kategori & Merek",
    subtitle: "Kelola master data kategori dan merek sepatu",
  },
  "Inventori & Stok": {
    component: InventoriPage,
    title: "Inventori & Stok",
    subtitle: "Pencatatan stok masuk, retur/koreksi, dan riwayat mutasi",
  },
  "Data Pelanggan": {
    component: PelangganPage,
    title: "Data Pelanggan",
    subtitle: "Daftar pelanggan dan riwayat pembelian",
  },
  Laporan: {
    component: LaporanPage,
    title: "Laporan",
    subtitle: "Laporan penjualan periode dan kondisi stok sepatu",
  },
  "Manajemen User": {
    component: UserPage,
    title: "Manajemen User",
    subtitle: "Kelola akun Admin / Kasir dan Pemilik Toko",
  },
};

/**
 * Ubah nilai ACTIVE_PAGE_KEY di bawah ini untuk mengganti halaman yang tampil:
 * Pilihan:
 * - 'Login'
 * - 'Dashboard'
 * - 'Transaksi Kasir' (Default)
 * - 'Produk & Varian'
 * - 'Kategori & Merek'
 * - 'Inventori & Stok'
 * - 'Data Pelanggan'
 * - 'Laporan'
 * - 'Manajemen User'
 */
const ACTIVE_PAGE_KEY = "Transaksi Kasir";

export default function App() {
  if (ACTIVE_PAGE_KEY === "Login") {
    return <LoginPage />;
  }

  const activeConfig = PAGE_MAP[ACTIVE_PAGE_KEY] || PAGE_MAP["Transaksi Kasir"];
  const ActivePageComponent = activeConfig.component;

  return (
    // <LoginPage />
    <MainLayout
      activeMenu={ACTIVE_PAGE_KEY}
      pageTitle={activeConfig.title}
      pageSubtitle={activeConfig.subtitle}
    >
    {/* <DashboardPage/> */}
    {/* <InventoriPage/> */}
    {/* <KasirPage/> */}
    {/* <KategoriMerekPage/> */}
    {/* <LaporanPage/> */}
    {/* <PelangganPage/> */}
    {/* <ProdukPage/> */}
    <UserPage/>
    </MainLayout> 
  );
}
