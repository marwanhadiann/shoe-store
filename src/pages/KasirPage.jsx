import { useState } from 'react';
import {
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  UserCheck,
  Percent,
  Wallet,
  Printer,
  Filter,
  AlertCircle,
  CheckCircle2,
  RotateCcw,
  Banknote,
  QrCode,
  CreditCard,
  Landmark,
  X,
} from 'lucide-react';
import { formatRupiah } from '../data/mockData';
import NotaPreviewCard from '../components/kasir/NotaPreviewCard';

const PAYMENT_OPTIONS = [
  { id: 'Tunai', label: 'Tunai', icon: Banknote },
  { id: 'QRIS', label: 'QRIS', icon: QrCode },
  { id: 'Debit BCA', label: 'Debit BCA', icon: CreditCard },
  { id: 'Transfer Bank', label: 'Transfer Bank', icon: Landmark },
];

// Helper 1: Format angka menjadi string bertitik ribuan (cth: "1050000" -> "1.050.000")
const formatNumberDots = (value) => {
  if (value === '' || value === null || value === undefined) return '';
  const digits = String(value).replace(/\D/g, '');
  if (!digits) return '';
  return new Intl.NumberFormat('id-ID').format(Number(digits));
};

// Helper 2: Ambil digit angka saja dan buang angka 0 di depan (cth: "050.000" -> "50000")
const sanitizeDigits = (rawValue) => {
  return String(rawValue).replace(/\D/g, '').replace(/^0+(?=\d)/, '');
};

// Helper 3: Membuat nomor nota otomatis format INV-YYYYMMDD-XXX tanpa duplikat
const generateInvoiceNo = (transactionsList = []) => {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const prefix = `INV-${yyyy}${mm}${dd}-`;

  const usedNumbers = transactionsList
    .filter((trx) => trx.invoice?.startsWith(prefix))
    .map((trx) => parseInt(trx.invoice.slice(prefix.length), 10))
    .filter((num) => !Number.isNaN(num));

  const nextNumber = usedNumbers.length > 0 ? Math.max(...usedNumbers) + 1 : 1;
  return `${prefix}${String(nextNumber).padStart(3, '0')}`;
};

// Helper 4: Format tanggal & jam transaksi saat ini
const formatNowDateTime = () => {
  const now = new Date();
  const datePart = now.toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
  const timePart = now.toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return `${datePart}, ${timePart.replace('.', ':')}`;
};

export default function KasirPage({
  currentUser,
  products = [],
  setProducts,
  categories = [],
  brands = [],
  customers = [],
  setCustomers,
  transactions = [],
  setTransactions,
  stockMutations = [],
  setStockMutations,
}) {
  // === 1. STATE LOKAL HALAMAN KASIR ===
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBrand, setSelectedBrand] = useState('all');

  // Pilihan ukuran aktif per produk, contoh: { 'PRD-001': 41 }
  const [selectedSizes, setSelectedSizes] = useState({});

  // Isi keranjang & form transaksi
  const [cart, setCart] = useState([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [discountValue, setDiscountValue] = useState('');
  const [discountType, setDiscountType] = useState('rp'); // 'rp' | 'percent'
  const [paymentMethod, setPaymentMethod] = useState('Tunai');
  const [paidAmount, setPaidAmount] = useState(''); // Disimpan sebagai digit murni tanpa titik

  // Snapshot struk terakhir setelah disimpan
  const [lastTransaction, setLastTransaction] = useState(null);

  // Banner pesan sukses / peringatan tepat di atas tombol Simpan
  const [feedback, setFeedback] = useState(null);

  // === 2. HELPER PENGAMBILAN UKURAN, STOK & JUMLAH DI KERANJANG ===
  const getActiveSize = (product) => {
    const manualSize = selectedSizes[product.id];
    const manualVariant = product.variants.find((v) => v.size === manualSize && v.stock > 0);
    if (manualVariant) return manualVariant.size;

    const defaultVariant = product.variants.find(
      (v) => v.size === product.selectedSize && v.stock > 0
    );
    if (defaultVariant) return defaultVariant.size;

    const firstAvailable = product.variants.find((v) => v.stock > 0);
    return firstAvailable ? firstAvailable.size : null;
  };

  const getAvailableStock = (productId, size) => {
    const product = products.find((p) => p.id === productId);
    const variant = product?.variants.find((v) => v.size === size);
    return variant ? variant.stock : 0;
  };

  const getQtyInCart = (productId, size) => {
    const item = cart.find((c) => c.id === `${productId}-${size}`);
    return item ? item.qty : 0;
  };

  // === 3. DERIVED STATE (DATA TURUNAN) ===
  const hasActiveFilter =
    searchQuery.trim() !== '' || selectedCategory !== 'all' || selectedBrand !== 'all';

  const filteredProducts = products.filter((product) => {
    const keyword = searchQuery.trim().toLowerCase();
    const matchSearch =
      keyword === '' ||
      (product.name || '').toLowerCase().includes(keyword) ||
      (product.sku || '').toLowerCase().includes(keyword) ||
      (product.brand || '').toLowerCase().includes(keyword) ||
      (product.category || '').toLowerCase().includes(keyword);

    const matchCategory =
      selectedCategory === 'all' ||
      (product.category || '').toLowerCase() === selectedCategory.toLowerCase();

    const matchBrand =
      selectedBrand === 'all' ||
      (product.brand || '').toLowerCase() === selectedBrand.toLowerCase();

    return matchSearch && matchCategory && matchBrand;
  });

  const nextInvoiceNo = generateInvoiceNo(transactions);
  const selectedCustomer = customers.find((c) => c.id === selectedCustomerId);
  const customerName = selectedCustomer ? selectedCustomer.name : 'Pelanggan Umum';
  const cashierName = currentUser?.name || 'Kasir';

  const totalPairs = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.qty * item.price, 0);

  const rawDiscount = Number(discountValue) || 0;
  const discountAmount =
    discountType === 'percent'
      ? Math.round((subtotal * Math.min(rawDiscount, 100)) / 100)
      : Math.min(rawDiscount, subtotal);

  const total = Math.max(0, subtotal - discountAmount);

  // Untuk non-tunai (QRIS / Debit BCA / Transfer Bank), nominal otomatis uang pas sesuai total
  const isCashPayment = paymentMethod === 'Tunai';
  const effectivePaidNum = isCashPayment ? Number(paidAmount) || 0 : total;
  const effectiveChangeAmount = effectivePaidNum - total;

  // === 4. EVENT HANDLERS ===
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setSelectedBrand('all');
  };

  const handleSelectSize = (productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
    setFeedback(null);
  };

  const handleAddToCart = (product) => {
    const activeSize = getActiveSize(product);
    if (!activeSize) {
      setFeedback({ type: 'error', message: `Stok ${product.name} sedang habis.` });
      return;
    }

    const availableStock = getAvailableStock(product.id, activeSize);
    const cartItemId = `${product.id}-${activeSize}`;
    const existingItem = cart.find((item) => item.id === cartItemId);

    if (existingItem && existingItem.qty >= availableStock) {
      setFeedback({
        type: 'error',
        message: `Stok ${product.name} (Uk. ${activeSize}) sudah maksimal (${availableStock} pasang).`,
      });
      return;
    }

    if (existingItem) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === cartItemId ? { ...item, qty: item.qty + 1 } : item
        )
      );
    } else {
      setCart((prevCart) => [
        ...prevCart,
        {
          id: cartItemId,
          productId: product.id,
          sku: product.sku,
          name: product.name,
          brand: product.brand,
          color: product.color,
          size: activeSize,
          qty: 1,
          price: product.sellPrice,
        },
      ]);
    }

    setFeedback(null);
  };

  const handleIncreaseQty = (cartItemId) => {
    const targetItem = cart.find((item) => item.id === cartItemId);
    if (!targetItem) return;

    const availableStock = getAvailableStock(targetItem.productId, targetItem.size);
    if (targetItem.qty >= availableStock) {
      setFeedback({
        type: 'error',
        message: `Maksimal stok ${targetItem.name} (Uk. ${targetItem.size}) hanya ${availableStock} pasang.`,
      });
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === cartItemId ? { ...item, qty: item.qty + 1 } : item
      )
    );
    setFeedback(null);
  };

  const handleDecreaseQty = (cartItemId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === cartItemId && item.qty > 1
          ? { ...item, qty: item.qty - 1 }
          : item
      )
    );
    setFeedback(null);
  };

  const handleRemoveFromCart = (cartItemId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
    setFeedback(null);
  };

  const handleDiscountChange = (e) => {
    const digitsOnly = sanitizeDigits(e.target.value);
    if (discountType === 'percent' && Number(digitsOnly) > 100) {
      setDiscountValue('100');
      return;
    }
    setDiscountValue(digitsOnly);
  };

  const handleDiscountTypeChange = (e) => {
    setDiscountType(e.target.value);
    setDiscountValue('');
  };

  const handleSelectPaymentMethod = (methodId) => {
    setPaymentMethod(methodId);
    setFeedback(null);
  };

  const handlePaidAmountChange = (e) => {
    const digitsOnly = sanitizeDigits(e.target.value);
    setPaidAmount(digitsOnly);
    setFeedback(null);
  };

  const handleFillExactAmount = () => {
    setPaidAmount(String(total));
    setFeedback(null);
  };

  const handleCheckout = () => {
    // 1. Validasi keranjang & pembayaran
    if (cart.length === 0) {
      setFeedback({
        type: 'error',
        message: 'Keranjang masih kosong. Pilih sepatu terlebih dahulu.',
      });
      return;
    }

    if (isCashPayment && effectivePaidNum < total) {
      setFeedback({
        type: 'error',
        message: `Uang bayar masih kurang ${formatRupiah(total - effectivePaidNum)}.`,
      });
      return;
    }

    // 2. Pastikan fungsi setter dari App.jsx benar-benar terkirim
    if (
      typeof setProducts !== 'function' ||
      typeof setTransactions !== 'function' ||
      typeof setStockMutations !== 'function'
    ) {
      setFeedback({
        type: 'error',
        message:
          'Gagal menyimpan: prop setProducts / setTransactions / setStockMutations belum dikirim dari App.jsx.',
      });
      return;
    }

    // 3. Validasi ulang stok terbaru sebelum potong stok
    for (const item of cart) {
      const liveStock = getAvailableStock(item.productId, item.size);
      if (item.qty > liveStock) {
        setFeedback({
          type: 'error',
          message: `Stok ${item.name} (Uk. ${item.size}) tidak mencukupi (sisa ${liveStock}).`,
        });
        return;
      }
    }

    const nowFormatted = formatNowDateTime();
    const dateOnly = nowFormatted.split(',')[0];
    const itemsSummary = cart
      .map((item) =>
        item.qty > 1
          ? `${item.name} (${item.size}) x${item.qty}`
          : `${item.name} (${item.size})`
      )
      .join(', ');

    const newTransaction = {
      invoice: nextInvoiceNo,
      date: nowFormatted,
      customer: customerName,
      itemsSummary,
      totalItems: totalPairs,
      discount: discountAmount,
      total,
      payment: paymentMethod,
      cashier: cashierName,
      status: 'Transaksi Selesai',
    };

    // 4. Potong stok varian secara immutable di state products
    setProducts((prevProducts) =>
      prevProducts.map((product) => {
        const cartItemsForProduct = cart.filter((item) => item.productId === product.id);
        if (cartItemsForProduct.length === 0) return product;

        const updatedVariants = product.variants.map((variant) => {
          const matched = cartItemsForProduct.find((item) => item.size === variant.size);
          if (!matched) return variant;
          return { ...variant, stock: Math.max(0, variant.stock - matched.qty) };
        });

        const newTotalStock = updatedVariants.reduce((sum, v) => sum + v.stock, 0);
        const minThreshold = product.minStock ?? 5;
        const newStatus =
          newTotalStock === 0
            ? 'Stok Habis'
            : newTotalStock <= minThreshold
            ? 'Stok Menipis'
            : 'Stok Aman';

        return {
          ...product,
          variants: updatedVariants,
          totalStock: newTotalStock,
          status: newStatus,
        };
      })
    );

    // 5. Tambahkan transaksi ke state global
    setTransactions((prevTransactions) => [newTransaction, ...prevTransactions]);

    // 6. Catat riwayat mutasi stok keluar
    setStockMutations((prevMutations) => {
      const maxIdNum = prevMutations.reduce((max, mut) => {
        const parsed = parseInt(String(mut.id).replace('MUT-', ''), 10);
        return Number.isNaN(parsed) ? max : Math.max(max, parsed);
      }, 0);

      const newMutations = cart.map((item, index) => ({
        id: `MUT-${String(maxIdNum + index + 1).padStart(3, '0')}`,
        date: nowFormatted,
        sku: `${item.sku} (Uk. ${item.size} / ${item.color})`,
        productName: item.name,
        type: 'Stok Keluar',
        qty: `-${item.qty}`,
        note: `Penjualan Kasir #${nextInvoiceNo}`,
        officer: cashierName,
      }));

      return [...newMutations, ...prevMutations];
    });

    // 7. Perbarui riwayat belanja pelanggan jika memilih pelanggan terdaftar
    if (typeof setCustomers === 'function' && selectedCustomerId) {
      setCustomers((prevCustomers) =>
        prevCustomers.map((cust) => {
          if (cust.id !== selectedCustomerId) return cust;
          const newHistoryEntry = {
            invoice: nextInvoiceNo,
            date: dateOnly,
            items: itemsSummary,
            total,
            status: 'Transaksi Selesai',
          };
          return {
            ...cust,
            totalTransactions: (cust.totalTransactions || 0) + 1,
            totalSpent: (cust.totalSpent || 0) + total,
            purchaseHistory: [newHistoryEntry, ...(cust.purchaseHistory || [])],
          };
        })
      );
    }

    // 8. Simpan snapshot nota terakhir & reset form kasir
    setLastTransaction({
      invoiceNo: nextInvoiceNo,
      date: nowFormatted,
      cashierName,
      customerName,
      items: [...cart],
      subtotal,
      discountAmount,
      total,
      paymentMethod,
      paidAmount: effectivePaidNum,
      changeAmount: effectiveChangeAmount,
    });

    const savedTotalPairs = totalPairs;
    setCart([]);
    setSelectedCustomerId('');
    setDiscountValue('');
    setPaidAmount('');
    setPaymentMethod('Tunai');
    setFeedback({
      type: 'success',
      message: `Transaksi ${nextInvoiceNo} (${savedTotalPairs} pasang) berhasil disimpan! Stok dan mutasi telah diperbarui.`,
    });
  };

  // Data yang dikirim ke komponen NotaPreviewCard
  const isShowingDraft = cart.length > 0;
  const activeReceiptData = isShowingDraft
    ? {
        invoiceNo: nextInvoiceNo,
        date: formatNowDateTime(),
        cashierName,
        customerName,
        items: cart,
        subtotal,
        discountAmount,
        total,
        paymentMethod,
        paidAmount: effectivePaidNum,
        changeAmount: effectiveChangeAmount,
      }
    : lastTransaction;

  return (
    <div className="flex flex-col xl:flex-row gap-6 items-start">
      {/* KOLOM KIRI (65%): Pencarian, Filter & Katalog Grid Sepatu */}
      <section className="w-full xl:w-[65%] space-y-5">
        {/* Bar Pencarian & Filter */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
            <div className="md:col-span-6 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari kode SKU atau nama sepatu (cth: Compass, CMP-GZL)..."
                className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
            </div>

            <div className="md:col-span-3 relative">
              <Filter className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full pl-8 pr-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              >
                <option value="all">Semua Kategori</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-full px-3 py-2.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              >
                <option value="all">Semua Merek</option>
                {brands.map((brand) => (
                  <option key={brand.id} value={brand.name}>
                    {brand.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Menampilkan <strong className="text-slate-700">{filteredProducts.length}</strong> dari{' '}
              <strong className="text-slate-700">{products.length}</strong> produk sepatu
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 font-semibold text-[#F86C6B] hover:text-[#E55A59] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset Filter</span>
              </button>
            )}
          </div>
        </div>

        {/* Grid Kartu Produk Sepatu */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-10 text-center">
            <p className="text-sm font-semibold text-slate-700">Sepatu tidak ditemukan</p>
            <p className="text-xs text-slate-500 mt-1">
              Coba ubah kata kunci pencarian atau filter kategori/merek.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filter</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProducts.map((product) => {
              const isOutOfStock = product.totalStock === 0;
              const isLowStock = product.totalStock > 0 && product.totalStock <= 5;
              const activeSize = getActiveSize(product);
              const activeVariant = product.variants.find((v) => v.size === activeSize);

              // Hitung jumlah ukuran aktif yang sudah ada di keranjang
              const qtyInCart = activeSize ? getQtyInCart(product.id, activeSize) : 0;
              const remainingToAdd = activeVariant
                ? Math.max(0, activeVariant.stock - qtyInCart)
                : 0;
              const isMaxInCart = Boolean(activeVariant) && remainingToAdd === 0;
              const isAddDisabled = isOutOfStock || !activeSize || isMaxInCart;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col justify-between hover:border-slate-300 transition-colors"
                >
                  <div>
                    {/* Header Kartu: Merek & Badge Stok Total */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F86C6B] bg-rose-50 px-2.5 py-0.5 rounded-md">
                        {product.brand}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          isOutOfStock
                            ? 'bg-rose-100 text-rose-700'
                            : isLowStock
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {isOutOfStock ? 'Stok Habis' : `Stok: ${product.totalStock}`}
                      </span>
                    </div>

                    {/* Nama & SKU */}
                    <h3 className="text-sm font-bold text-slate-800 leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-[11px] font-mono text-slate-400 mt-0.5">{product.sku}</p>

                    {/* Indikator Warna */}
                    <div className="flex items-center gap-2 mt-3">
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                        style={{ backgroundColor: product.colorHex }}
                      />
                      <span className="text-xs text-slate-600">Warna: {product.color}</span>
                    </div>

                    {/* Pilihan Pill Ukuran */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1.5 gap-2">
                        <p className="text-[11px] font-medium text-slate-500">Pilih Ukuran:</p>
                        {activeVariant && (
                          <span
                            className={`text-[11px] font-semibold ${
                              isMaxInCart ? 'text-amber-600' : 'text-slate-600'
                            }`}
                          >
                            {isMaxInCart
                              ? `Maks. di keranjang (${qtyInCart}/${activeVariant.stock})`
                              : `Sisa: ${remainingToAdd} psg`}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {product.variants.map((v) => {
                          const isSelected = v.size === activeSize && v.stock > 0;
                          const isEmpty = v.stock === 0;
                          const variantInCart = getQtyInCart(product.id, v.size);
                          const isVariantFull = v.stock > 0 && variantInCart >= v.stock;

                          return (
                            <button
                              key={v.size}
                              type="button"
                              disabled={isEmpty}
                              onClick={() => handleSelectSize(product.id, v.size)}
                              className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                                isEmpty
                                  ? 'bg-slate-100 border-slate-200 text-slate-300 line-through cursor-not-allowed'
                                  : isSelected && isVariantFull
                                  ? 'bg-slate-400 border-slate-400 text-white cursor-pointer'
                                  : isSelected
                                  ? 'bg-[#F86C6B] border-[#F86C6B] text-white cursor-pointer'
                                  : isVariantFull
                                  ? 'bg-slate-100 border-slate-300 text-slate-500 cursor-pointer'
                                  : 'bg-white border-slate-200 text-slate-700 hover:border-[#F86C6B] cursor-pointer'
                              }`}
                            >
                              {v.size}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Harga Jual & Tombol Tambah */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] text-slate-400">Harga Jual</p>
                      <p className="text-sm font-bold text-slate-800">
                        {formatRupiah(product.sellPrice)}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={isAddDisabled}
                      onClick={() => handleAddToCart(product)}
                      className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                        isAddDisabled
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : 'bg-[#F86C6B] hover:bg-[#E55A59] text-white cursor-pointer'
                      }`}
                    >
                      {isMaxInCart ? (
                        <span>Stok Maks</span>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Tambah</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* KOLOM KANAN (35%): Panel Keranjang Transaksi & Pratinjau Nota */}
      <aside className="w-full xl:w-[35%] space-y-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5">
          {/* Header Keranjang */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-[#F86C6B] flex items-center justify-center">
                <ShoppingCart className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-slate-800">Keranjang Transaksi</h3>
                <p className="text-[11px] text-slate-500">{nextInvoiceNo}</p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              {totalPairs} Pasang
            </span>
          </div>

          {/* Pilihan Pelanggan (Opsional) */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
              <UserCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>Pelanggan (Opsional)</span>
            </label>
            <select
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
            >
              <option value="">Pelanggan Umum (Walk-in)</option>
              {customers.map((cust) => (
                <option key={cust.id} value={cust.id}>
                  {cust.name} — {cust.phone}
                </option>
              ))}
            </select>
          </div>

          {/* Daftar Item Terpilih */}
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Item Terpilih
            </p>
            {cart.length === 0 ? (
              <div className="p-5 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 text-center">
                <p className="text-xs font-medium text-slate-500">Keranjang masih kosong</p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Pilih ukuran pada katalog lalu klik tombol + Tambah
                </p>
              </div>
            ) : (
              cart.map((item) => {
                const maxStock = getAvailableStock(item.productId, item.size);

                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          {item.brand} • Ukuran {item.size} • {item.color}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFromCart(item.id)}
                        aria-label="Hapus item"
                        className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-1">
                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center rounded-lg border border-slate-200 bg-white">
                          <button
                            type="button"
                            disabled={item.qty <= 1}
                            onClick={() => handleDecreaseQty(item.id)}
                            aria-label="Kurangi jumlah"
                            className={`p-1.5 rounded-l-lg ${
                              item.qty <= 1
                                ? 'text-slate-300 cursor-not-allowed'
                                : 'text-slate-600 hover:bg-slate-100 cursor-pointer'
                            }`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold text-slate-800">{item.qty}</span>
                          <button
                            type="button"
                            disabled={item.qty >= maxStock}
                            onClick={() => handleIncreaseQty(item.id)}
                            aria-label="Tambah jumlah"
                            className={`p-1.5 rounded-r-lg ${
                              item.qty >= maxStock
                                ? 'text-slate-300 cursor-not-allowed'
                                : 'text-slate-600 hover:bg-slate-100 cursor-pointer'
                            }`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="text-[10px] text-slate-400">Maks. {maxStock}</span>
                      </div>

                      <p className="text-sm font-bold text-slate-800">
                        {formatRupiah(item.qty * item.price)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Input Diskon (Rp bertitik ribuan / %) */}
          <div>
            <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1.5">
              <Percent className="w-3.5 h-3.5 text-slate-400" />
              <span>Diskon Transaksi</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                inputMode="numeric"
                value={discountType === 'rp' ? formatNumberDots(discountValue) : discountValue}
                onChange={handleDiscountChange}
                placeholder="0"
                className="flex-1 px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
              />
              <select
                value={discountType}
                onChange={handleDiscountTypeChange}
                className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700 focus:outline-none focus:border-[#F86C6B]"
              >
                <option value="rp">Rp</option>
                <option value="percent">%</option>
              </select>
            </div>
          </div>

          {/* Rincian Subtotal & Total Akhir */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex justify-between text-xs text-slate-500">
              <span>Subtotal ({totalPairs} pasang)</span>
              <span className="font-medium text-slate-700">{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-slate-500">
              <span>Diskon</span>
              <span className="font-medium text-[#F86C6B]">-{formatRupiah(discountAmount)}</span>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
              <span className="text-sm font-bold text-slate-800">Total Akhir</span>
              <span className="text-lg font-extrabold text-[#F86C6B]">{formatRupiah(total)}</span>
            </div>
          </div>

          {/* Metode Pembayaran (4 Tombol Interaktif) */}
          <div className="space-y-3">
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">Metode Pembayaran</p>
              <div className="grid grid-cols-2 gap-2">
                {PAYMENT_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isActive = paymentMethod === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleSelectPaymentMethod(option.id)}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#F86C6B] border-[#F86C6B] text-white shadow-sm'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-[#F86C6B] hover:text-slate-800'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input Uang Bayar dengan Format Titik Ribuan */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                  <Wallet className="w-3.5 h-3.5 text-slate-400" />
                  <span>{isCashPayment ? 'Uang Bayar (Tunai)' : `Nominal ${paymentMethod}`}</span>
                </label>
                {isCashPayment && total > 0 && (
                  <button
                    type="button"
                    onClick={handleFillExactAmount}
                    className="text-[11px] font-semibold text-[#F86C6B] hover:text-[#E55A59] cursor-pointer"
                  >
                    Uang Pas
                  </button>
                )}
              </div>

              {isCashPayment ? (
                <div className="relative">
                  <span className="text-sm font-semibold text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                    Rp
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={formatNumberDots(paidAmount)}
                    onChange={handlePaidAmountChange}
                    placeholder="0"
                    className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#F86C6B]/30 focus:border-[#F86C6B]"
                  />
                </div>
              ) : (
                <div className="px-3.5 py-2.5 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-800">
                    {formatRupiah(total)}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500">
                    Otomatis uang pas
                  </span>
                </div>
              )}
            </div>

            {/* Kembalian / Kurang Bayar */}
            <div
              className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg border ${
                cart.length > 0 && effectiveChangeAmount < 0
                  ? 'bg-rose-50 border-rose-200'
                  : 'bg-emerald-50 border-emerald-200'
              }`}
            >
              <span
                className={`text-xs font-semibold ${
                  cart.length > 0 && effectiveChangeAmount < 0
                    ? 'text-rose-700'
                    : 'text-emerald-700'
                }`}
              >
                {cart.length > 0 && effectiveChangeAmount < 0 ? 'Kurang Bayar' : 'Kembalian'}
              </span>
              <span
                className={`text-sm font-bold ${
                  cart.length > 0 && effectiveChangeAmount < 0
                    ? 'text-rose-700'
                    : 'text-emerald-700'
                }`}
              >
                {cart.length === 0
                  ? formatRupiah(0)
                  : formatRupiah(Math.abs(effectiveChangeAmount))}
              </span>
            </div>
          </div>

          {/* Banner Sukses / Error — Tepat di atas tombol Simpan agar langsung terlihat */}
          {feedback && (
            <div
              className={`p-3 rounded-lg border flex items-start justify-between gap-2 text-xs ${
                feedback.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                  : 'bg-rose-50 border-rose-200 text-rose-700'
              }`}
            >
              <div className="flex items-start gap-2">
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback.message}</span>
              </div>
              <button
                type="button"
                aria-label="Tutup pesan"
                onClick={() => setFeedback(null)}
                className="p-0.5 opacity-70 hover:opacity-100 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Tombol Simpan & Cetak Nota */}
          <button
            type="button"
            disabled={cart.length === 0}
            onClick={handleCheckout}
            className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-sm font-semibold shadow-sm transition-colors ${
              cart.length === 0
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-[#F86C6B] hover:bg-[#E55A59] text-white cursor-pointer'
            }`}
          >
            <Printer className="w-4 h-4" />
            <span>Simpan &amp; Cetak Nota</span>
          </button>
        </div>

        {/* Komponen Pratinjau Nota Belanja */}
        <NotaPreviewCard receiptData={activeReceiptData} isDraft={isShowingDraft} />
      </aside>
    </div>
  );
}