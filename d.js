// Data dummy untuk produk kasir
window.dataBahanAjar = [
    {
        kode: "A11",
        nama: "Sampoerna Mild",
        stok: 150,
        status: "Tersedia",
        harga: 20000,
        kategori: "Rokok"
    },
    {
        kode: "A12",
        nama: "Djarum Super",
        stok: 75,
        status: "Tersedia",
        harga: 35000,
        kategori: "Rokok"
    },
    {
        kode: "A13",
        nama: "Dunhill",
        stok: 50,
        status: "Terbatas",
        harga: 30000,
        kategori: "Rokok"
    },
    {
        kode: "B01",
        nama: "Aqua 600ml",
        stok: 200,
        status: "Tersedia",
        harga: 3000,
        kategori: "Minuman"
    },
    {
        kode: "C01",
        nama: "Indomie Goreng",
        stok: 100,
        status: "Tersedia",
        harga: 3500,
        kategori: "Makanan"
    }
];

// Data dummy untuk transaksi/pengiriman
window.dataPengiriman = [
    {
        noDO: "DO2023001",
        namaMahasiswa: "A13",
        status: "Dikirim",
        progress: 75,
        ekspedisi: "Rp 20.000",
        tanggalKirim: "2023-10-15",
        totalPembayaran: 130000,
        items: [
            { kode: "A13", nama: "Dunhill", qty: 4, harga: 30000 },
            { kode: "B01", nama: "Aqua 600ml", qty: 10, harga: 3000 }
        ]
    },
    {
        noDO: "DO2023002",
        namaMahasiswa: "A12",
        status: "Selesai",
        progress: 100,
        ekspedisi: "Rp 35.000",
        tanggalKirim: "2023-10-05",
        totalPembayaran: 190000,
        items: [
            { kode: "A12", nama: "Djarum Super", qty: 5, harga: 35000 },
            { kode: "C01", nama: "Indomie Goreng", qty: 5, harga: 3500 }
        ]
    },
    {
        noDO: "DO2023003",
        namaMahasiswa: "A11",
        status: "Diproses",
        progress: 50,
        ekspedisi: "Rp 30.000",
        tanggalKirim: "2023-10-20",
        totalPembayaran: 300000,
        items: [
            { kode: "A11", nama: "Sampoerna Mild", qty: 15, harga: 20000 }
        ]
    }
];

// Data dummy untuk user (untuk development)
window.dummyUsers = [
    {
        email: "demo@kasir.com",
        password: "demo123", // Dalam aplikasi nyata, ini harus di-hash
        name: "Demo User",
        role: "kasir"
    },
    {
        email: "admin@kasir.com",
        password: "admin123",
        name: "Administrator",
        role: "admin"
    }
];

// Fungsi utility untuk data
window.DataUtils = {
    // Cari produk berdasarkan kode
    findProductByCode: (code) => {
        return window.dataBahanAjar?.find(item => item.kode === code) || null;
    },
    
    // Cari transaksi berdasarkan nomor DO
    findTransactionByDO: (doNumber) => {
        return window.dataPengiriman?.find(item => item.noDO === doNumber) || null;
    },
    
    // Update stok produk
    updateProductStock: (code, newStock) => {
        const product = window.DataUtils.findProductByCode(code);
        if (product) {
            product.stok = Math.max(0, newStock);
            product.status = newStock > 10 ? 'Tersedia' : newStock > 0 ? 'Terbatas' : 'Habis';
            return true;
        }
        return false;
    },
    
    // Validasi data produk
    validateProduct: (product) => {
        return product && 
               typeof product.kode === 'string' && product.kode.length > 0 &&
               typeof product.nama === 'string' && product.nama.length > 0 &&
               typeof product.stok === 'number' && product.stok >= 0 &&
               typeof product.harga === 'number' && product.harga > 0;
    }
};

// Log untuk debugging
console.log('Data dummy berhasil dimuat:', {
    produk: window.dataBahanAjar?.length || 0,
    transaksi: window.dataPengiriman?.length || 0,
    users: window.dummyUsers?.length || 0
});  