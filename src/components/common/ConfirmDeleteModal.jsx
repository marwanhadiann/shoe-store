import { useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDeleteModal({
  isOpen,
  title = 'Konfirmasi Hapus',
  itemLabel = 'data',
  itemName = '',
  itemDetail = '',
  warningText = 'Tindakan ini tidak dapat dibatalkan dan data akan dihapus dari sistem.',
  onConfirm,
  onCancel,
}) {
  // Tutup popup saat user menekan tombol Escape di keyboard
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onCancel?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-2xl p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Tombol Tutup (X) di pojok kanan atas */}
        <button
          type="button"
          aria-label="Tutup popup"
          onClick={onCancel}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Ikon Peringatan */}
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-rose-50 text-rose-600 ring-8 ring-rose-50/60 flex items-center justify-center">
          <AlertTriangle className="w-7 h-7" />
        </div>

        {/* Judul & Pesan Dinamis */}
        <h3 id="confirm-delete-title" className="text-lg font-bold text-slate-800">
          {title}
        </h3>
        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
          Anda yakin mau menghapus {itemLabel}{' '}
          <strong className="text-slate-900">&ldquo;{itemName}&rdquo;</strong>?
        </p>

        {/* Chip Info Tambahan (SKU / Kode) */}
        {itemDetail && (
          <div className="mt-3 inline-flex items-center px-3 py-1 rounded-full bg-slate-100 text-xs font-mono font-semibold text-slate-600">
            {itemDetail}
          </div>
        )}

        <p className="text-xs text-slate-400 mt-3">{warningText}</p>

        {/* 2 Opsi Tombol: Tidak & Ya */}
        <div className="grid grid-cols-2 gap-3 mt-6">
          <button
            type="button"
            onClick={onCancel}
            className="w-full py-2.5 px-4 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            Tidak
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="w-full py-2.5 px-4 rounded-lg bg-rose-600 hover:bg-rose-700 text-sm font-semibold text-white shadow-sm transition-colors cursor-pointer"
          >
            Ya
          </button>
        </div>
      </div>
    </div>
  );
}