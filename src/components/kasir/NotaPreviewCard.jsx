import { Printer, ReceiptText } from 'lucide-react';
import { cartItems, cartSummary, formatRupiah, storeInfo } from '../../data/mockData';

export default function NotaPreviewCard() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <ReceiptText className="w-4 h-4 text-[#F86C6B]" />
          <h4 className="text-sm font-bold text-slate-800">Pratinjau Nota Belanja</h4>
        </div>
        {/* TODO: Tambahkan event handler cetak struk thermal di sini */}
        <button
          type="button"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" />
          <span>Cetak Ulang</span>
        </button>
      </div>

      {/* Tampilan Struk Thermal Siap Cetak */}
      <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4 font-mono text-xs text-slate-700 space-y-3">
        <div className="text-center border-b border-dashed border-slate-300 pb-3">
          <p className="text-sm font-bold text-slate-900 uppercase">{storeInfo.name}</p>
          <p className="text-[11px] text-slate-500 mt-0.5">{storeInfo.address}</p>
          <p className="text-[11px] text-slate-500">Telp: {storeInfo.phone}</p>
        </div>

        <div className="space-y-1 text-[11px] border-b border-dashed border-slate-300 pb-3">
          <div className="flex justify-between">
            <span className="text-slate-500">No. Nota</span>
            <span className="font-semibold text-slate-800">{cartSummary.invoiceNo}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Tanggal</span>
            <span>{cartSummary.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Kasir</span>
            <span>{storeInfo.cashierName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Pelanggan</span>
            <span>{cartSummary.customerName}</span>
          </div>
        </div>

        <div className="space-y-2 border-b border-dashed border-slate-300 pb-3">
          {cartItems.map((item) => (
            <div key={item.id}>
              <p className="font-semibold text-slate-800">
                {item.name} ({item.size} / {item.color})
              </p>
              <div className="flex justify-between text-[11px] text-slate-600">
                <span>
                  {item.qty} x {formatRupiah(item.price)}
                </span>
                <span className="font-semibold text-slate-800">
                  {formatRupiah(item.qty * item.price)}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-1 text-[11px]">
          <div className="flex justify-between">
            <span className="text-slate-500">Subtotal</span>
            <span>{formatRupiah(cartSummary.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Diskon</span>
            <span className="text-[#F86C6B]">-{formatRupiah(cartSummary.discountAmount)}</span>
          </div>
          <div className="flex justify-between text-xs font-bold text-slate-900 pt-1 border-t border-dashed border-slate-300">
            <span>TOTAL AKHIR</span>
            <span>{formatRupiah(cartSummary.total)}</span>
          </div>
          <div className="flex justify-between pt-1">
            <span className="text-slate-500">Bayar ({cartSummary.paymentMethod})</span>
            <span>{formatRupiah(cartSummary.paidAmount)}</span>
          </div>
          <div className="flex justify-between font-semibold text-emerald-700">
            <span>Kembalian</span>
            <span>{formatRupiah(cartSummary.changeAmount)}</span>
          </div>
        </div>

        <div className="text-center pt-3 border-t border-dashed border-slate-300 text-[11px] text-slate-500">
          <p>Terima kasih telah berbelanja di {storeInfo.name}!</p>
          <p>Barang yang sudah dibeli dapat ditukar maks. 3 hari.</p>
        </div>
      </div>
    </div>
  );
}
