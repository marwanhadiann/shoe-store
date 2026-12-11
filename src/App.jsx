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

// Import data awal dari mockData.js untuk dijadikan state terpusat

import {
  users as initialUsers,
  shoeProducts as initialProducts,
  categories as initialCategories,
  brands as initialBrands,
  customers as initialCustomer,
  salesTransactions as initialTransactions,
  stockMutations as initialStocksMutations,
} from "./data/mockData";
import { useState } from "react";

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

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [users, setUsers] = useState(initialUsers);
  const [products, setProducts] = useState(initialProducts);
  const [categories, setCategories] = useState(initialCategories);
  const [brands, setBrands] = useState(initialBrands);
  const [customers, setCustomers] = useState(initialCustomer);
  const [trancsactions, setTransactions] = useState(initialTransactions);
  const [stockMutations, setStockMutations] = useState(initialStocksMutations);

  const handleLogin = (loggedInUser) => {
    setCurrentUser(loggedInUser);
    setActiveMenu(
      loggedInUser.role === "Admin / Kasir" ? "Transaksi Kasir" : "Dashboard",
    );
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveMenu("Dashboard");
  };

  if (!currentUser) {
    return <LoginPage users={users} onLogin={handleLogin} />;
  }

  const activeConfig = PAGE_MAP[activeMenu] || PAGE_MAP["Dashboard"];
  const ActivePageComponent = activeConfig.component;

  return (
    <MainLayout
      currentUser={currentUser}
      activeMenu={activeMenu}
      pageTitle={activeConfig.title}
      pageSubtitle={activeConfig.subtitle}
      onSelectMenu={setActiveMenu}
      onLogout={handleLogout}
    >
      <ActivePageComponent
        currentUser={currentUser}
        users={users}
        setUsers={setUsers}
        products={products}
        setProducts={setProducts}
        categories={categories}
        setCategories={setCategories}
        brands={brands}
        setBrands={setBrands}
        customers={customers}
        setCustomers={setCustomers}
        trancsactions={trancsactions}
        setTransactions={setTransactions}
        stockMutations={stockMutations}
        setStockMutations={setStockMutations}
      />
    </MainLayout>
  );
}
