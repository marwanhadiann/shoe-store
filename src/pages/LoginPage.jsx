import {
  Mail,
  Lock,
  Eye,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  EyeOff,
} from "lucide-react";
import logoImg from "../assets/logo.png";
import { storeInfo } from "../data/mockData";
import { useState } from "react";

export default function LoginPage({ users = [], onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMesage, setErrorMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMessage("");

    const foundUser = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password,
    );

    if (!foundUser) {
      setErrorMessage("Alamat email atau kata sandi yg anda masukkan salah.");
      return;
    }

    if (foundUser.status !== "Aktif") {
      setErrorMessage(
        "Akun Anda sudah tidak aktif, silahkan hubungi Pemilik Toko",
      );
      return;
    }

    onLogin(foundUser);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Sisi Kiri: Branding Toko Sepatu */}
        <div className="bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#F86C6B]/20 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#F86C6B]/10 blur-2xl pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-8">
              <img
                src={logoImg}
                alt={`Logo ${storeInfo.name}`}
                className="w-11 h-11 rounded-xl shadow-sm shrink-0 object-contain"
              />
              <div>
                <h1 className="text-xl font-bold tracking-tight text-white">
                  {storeInfo.name}
                </h1>
                <p className="text-xs text-slate-400">{storeInfo.tagline}</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-medium text-rose-200 mb-4">
              <ShieldCheck className="w-3.5 h-3.5 text-[#F86C6B]" />
              Sistem Informasi & Point of Sale
            </span>

            <h2 className="text-2xl sm:text-3xl font-bold leading-snug text-white mb-4">
              Kelola Penjualan Sepatu &amp; Stok Ukuran Lebih Cepat.
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed mb-8">
              Pantau stok varian ukuran 38–44, proses transaksi kasir dalam
              hitungan detik, dan cetak laporan penjualan harian secara
              terpusat.
            </p>

            <div className="space-y-3 text-sm text-slate-200">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F86C6B] shrink-0" />
                <span>Multi-varian ukuran &amp; warna terstruktur rapi</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F86C6B] shrink-0" />
                <span>Peringatan otomatis saat stok ukuran menipis</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#F86C6B] shrink-0" />
                <span>Mendukung peran Admin / Kasir &amp; Pemilik Toko</span>
              </div>
            </div>
          </div>

          <div className="relative z-10 pt-8 mt-8 border-t border-white/10 text-xs text-slate-400">
            <p>{storeInfo.address}</p>
            <p className="mt-1">Telp: {storeInfo.phone}</p>
          </div>
        </div>

        {/* Sisi Kanan: Form Login */}
        <div className="p-8 sm:p-10 flex flex-col justify-center">
          <div className="mb-8">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#F86C6B]">
              Autentikasi Pengguna
            </span>
            <h3 className="text-2xl font-bold text-slate-800 mt-1">
              Selamat Datang Kembali
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Silakan masuk menggunakan akun karyawan atau pemilik toko Anda.
            </p>
          </div>

          {errorMesage && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex items-center gap-2.5 text-sm text-rose-700">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
              <span>{errorMesage}</span>
            </div>
          )}

          {/* TODO: Tambahkan state & event handler submit form login di sini */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="login-email"
                className="block text-sm font-semibold text-slate-700 mb-1.5"
              >
                Alamat Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                {/* TODO: Tambahkan state & event handler input email di sini */}
                <input
                  id="login-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@langkahkita.id"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="login-password"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Kata Sandi / Password
                </label>
                {/* TODO: Tambahkan state & event handler lupa password di sini */}
                <button
                  type="button"
                  onClick={() =>
                    setErrorMessage(
                      "Hubungi Admin / Pemilik Toko untuk reset Kata Sandi Anda.",
                    )
                  }
                  className="text-xs font-medium text-[#F86C6B] hover:text-[#E55A59] cursor-pointer"
                >
                  Lupa kata sandi?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                {/* TODO: Tambahkan state & event handler input password di sini */}
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                />
                {/* TODO: Tambahkan state & event handler toggle show/hide password di sini */}
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Tampilkan kata sandi"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                {/* TODO: Tambahkan state & event handler checkbox ingat saya di sini */}
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-slate-300 accent-[#F86C6B]"
                />
                <span>Ingat sesi login saya</span>
              </label>
              <span className="text-xs text-slate-400">v1.0 Retail POS</span>
            </div>

            {/* TODO: Tambahkan state & event handler login di sini */}
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
            >
              <span>Masuk ke Sistem</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Info Akun Demo Statis */}
          <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-xs font-semibold text-slate-700 mb-2">
              Informasi Hak Akses Sistem:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-500">
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <p className="font-semibold text-slate-800">Admin / Kasir</p>
                <p>Transaksi POS, Produk &amp; Stok</p>
              </div>
              <div className="bg-white p-2.5 rounded-lg border border-slate-200">
                <p className="font-semibold text-slate-800">Pemilik Toko</p>
                <p>Dashboard, Laporan &amp; User</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
