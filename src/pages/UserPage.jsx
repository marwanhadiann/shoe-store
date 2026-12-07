import { UserPlus, Shield, Pencil, Power, Mail, Lock } from 'lucide-react';
import { users } from '../data/mockData';

export default function UserPage() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
      {/* Tabel Manajemen Pengguna */}
      <section className="xl:col-span-8 bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-800">Daftar Pengguna Sistem</h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Kelola akun Admin / Kasir dan Pemilik Toko beserta status aktifnya
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
            {users.length} Akun Terdaftar
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                <th className="py-3.5 px-5">Nama Pengguna</th>
                <th className="py-3.5 px-5">Email</th>
                <th className="py-3.5 px-5 text-center">Role</th>
                <th className="py-3.5 px-5 text-center">Status</th>
                <th className="py-3.5 px-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {users.map((user) => {
                const isOwner = user.role === 'Pemilik Toko';
                const isActive = user.status === 'Aktif';

                return (
                  <tr key={user.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-4 px-5">
                      <p className="font-semibold text-slate-800">{user.name}</p>
                      <p className="text-xs text-slate-400">Login terakhir: {user.lastLogin}</p>
                    </td>
                    <td className="py-4 px-5 text-slate-600">{user.email}</td>
                    <td className="py-4 px-5 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                          isOwner
                            ? 'bg-rose-100 text-[#F86C6B]'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        <Shield className="w-3 h-3" />
                        {user.role}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-center">
                      <span
                        className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${
                          isActive
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-rose-100 text-rose-700'
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <div className="flex items-center justify-center gap-1.5">
                        {/* TODO: Tambahkan state & event handler edit data pengguna di sini */}
                        <button
                          type="button"
                          title="Edit Pengguna"
                          className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-amber-50 hover:text-amber-600 cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        {/* TODO: Tambahkan state & event handler aktif/nonaktifkan akun di sini */}
                        <button
                          type="button"
                          title="Ubah Status Aktif"
                          className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                        >
                          <Power className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Form Tambah Pengguna Baru */}
      <aside className="xl:col-span-4 bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center gap-2.5 pb-4 mb-5 border-b border-slate-200">
          <div className="w-9 h-9 rounded-lg bg-rose-50 text-[#F86C6B] flex items-center justify-center">
            <UserPlus className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-800">Tambah Pengguna Baru</h3>
            <p className="text-xs text-slate-500">Buat akun akses staf atau pemilik</p>
          </div>
        </div>

        {/* TODO: Tambahkan state & event handler submit tambah pengguna baru di sini */}
        <form className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Nama Lengkap
            </label>
            {/* TODO: Tambahkan state & event handler input nama lengkap di sini */}
            <input
              type="text"
              placeholder="Contoh: Dinda Permata"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Alamat Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {/* TODO: Tambahkan state & event handler input email user baru di sini */}
              <input
                type="email"
                placeholder="dinda.kasir@langkahkita.id"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Kata Sandi Awal
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {/* TODO: Tambahkan state & event handler input password user baru di sini */}
              <input
                type="password"
                placeholder="Minimal 8 karakter"
                className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                Peran / Role
              </label>
              {/* TODO: Tambahkan state & event handler pilih role user di sini */}
              <select
                defaultValue="Admin / Kasir"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
              >
                <option value="Admin / Kasir">Admin / Kasir</option>
                <option value="Pemilik Toko">Pemilik Toko</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">Status</label>
              {/* TODO: Tambahkan state & event handler pilih status aktif user di sini */}
              <select
                defaultValue="Aktif"
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:border-[#F86C6B]"
              >
                <option value="Aktif">Aktif</option>
                <option value="Nonaktif">Nonaktif</option>
              </select>
            </div>
          </div>

          {/* TODO: Tambahkan state & event handler simpan pengguna baru di sini */}
          <button
            type="button"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#F86C6B] hover:bg-[#E55A59] text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer mt-2"
          >
            <UserPlus className="w-4 h-4" />
            <span>Simpan Pengguna Baru</span>
          </button>
        </form>
      </aside>
    </div>
  );
}
