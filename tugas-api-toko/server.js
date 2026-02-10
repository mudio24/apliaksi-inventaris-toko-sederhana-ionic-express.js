// ============================================
// Tugas API Inventaris Toko Sederhana
// Mata Kuliah: Pemrograman Bergerak - Pertemuan 9
// Dibuat dengan sepenuh hati dan secangkir kopi ☕
// ============================================

// Import library yang dibutuhkan
// express = framework utama buat bikin API
// cors = biar frontend bisa akses API kita (cross-origin)
// body-parser = buat parsing data JSON yang dikirim dari client
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

// Inisialisasi aplikasi express
// Pake nama 'tokoApp' biar lebih keren dan deskriptif daripada cuma 'app'
const tokoApp = express();

// Tentuin port yang dipake, default 3000
// Kalo mau ganti tinggal ubah angkanya di sini
const portServer = 3000;

// ============================================
// KONFIGURASI CORS
// Ini penting banget buat keamanan!
// Cuma izinin request dari http://localhost:8100
// Jadi kalo ada yang coba akses dari domain lain, bakal ditolak
// ============================================
const pengaturanCors = {
    origin: 'http://localhost:8100', // alamat frontend ionic kita
    methods: ['GET', 'POST'],        // method yang diizinkan
    optionsSuccessStatus: 200        // buat browser lawas yang ribet
};

// Pasang middleware cors dan body-parser
// Middleware itu kayak "satpam" yang ngecek setiap request sebelum masuk
tokoApp.use(cors(pengaturanCors));
tokoApp.use(bodyParser.json());

// ============================================
// DATA INVENTARIS GUDANG
// Ini array buat nyimpen data barang kita
// Untuk sementara datanya masih disimpen di memory (RAM)
// Kalo server di-restart, data balik ke awal lagi ya
// Nanti kalo mau lebih advance, bisa pake database beneran
// ============================================
let inventarisGudang = [
    {
        id: 1,
        nama_barang: 'Beras 5kg',
        harga: 65000
    }
];

// ============================================
// ENDPOINT GET /api/barang
// Fungsinya: Ambil semua data barang yang ada di gudang
// Response: Array of objects berisi semua barang
// ============================================
tokoApp.get('/api/barang', (req, res) => {
    // Log buat debugging, biar tau ada yang request data
    console.log(`[${new Date().toLocaleString('id-ID')}] 📦 Ada yang lagi lihat-lihat stok barang nih...`);
    
    // Kirim response berupa JSON dengan data inventaris
    // Tambahin info jumlah barang biar lebih informatif
    res.json({
        sukses: true,
        pesan: 'Data barang berhasil diambil',
        jumlah_barang: inventarisGudang.length,
        data: inventarisGudang
    });
});

// ============================================
// ENDPOINT POST /api/barang
// Fungsinya: Tambah barang baru ke inventaris
// Request body harus ada: nama_barang, harga
// ID di-generate otomatis pake Date.now()
// ============================================
tokoApp.post('/api/barang', (req, res) => {
    // Ambil data dari request body
    // Destructuring biar lebih rapi
    const payload = req.body;
    
    // Validasi sederhana - cek apakah nama_barang dan harga ada
    // Kalo gak ada, kasih response error
    if (!payload.nama_barang || !payload.harga) {
        console.log(`[${new Date().toLocaleString('id-ID')}] ⚠️ Ada yang coba tambah barang tapi datanya kurang lengkap!`);
        return res.status(400).json({
            sukses: false,
            pesan: 'Waduh, data nama_barang atau harga nya kosong nih. Lengkapin dulu ya!'
        });
    }
    
    // Bikin objek barang baru
    // ID pake Date.now() biar unik (milidetik sejak 1 Jan 1970)
    const barangBaru = {
        id: Date.now(),
        nama_barang: payload.nama_barang,
        harga: payload.harga
    };
    
    // Masukin ke array inventaris
    inventarisGudang.push(barangBaru);
    
    // Log buat ngasih tau ada barang baru masuk
    console.log(`[${new Date().toLocaleString('id-ID')}] ✅ YEAY! Barang baru masuk ke gudang: "${barangBaru.nama_barang}" | Harga: Rp${barangBaru.harga.toLocaleString('id-ID')}`);
    
    // Kirim response sukses beserta data barang yang baru ditambahin
    res.status(201).json({
        sukses: true,
        pesan: `Mantap! Barang "${barangBaru.nama_barang}" udah masuk ke gudang dengan selamat 🎉`,
        data: barangBaru
    });
});

// ============================================
// JALANKAN SERVER
// Di sinilah server mulai jalan dan siap menerima request
// ============================================
tokoApp.listen(portServer, () => {
    console.log('');
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║       🏪 SERVER INVENTARIS TOKO BERHASIL JALAN! 🏪         ║');
    console.log('╠════════════════════════════════════════════════════════════╣');
    console.log(`║  🚀 Server aktif di: http://localhost:${portServer}                ║`);
    console.log('║  📦 Endpoint GET:    /api/barang                           ║');
    console.log('║  📥 Endpoint POST:   /api/barang                           ║');
    console.log('║  🔒 CORS aktif untuk: http://localhost:8100                ║');
    console.log('╠════════════════════════════════════════════════════════════╣');
    console.log('║  Tekan Ctrl+C untuk matiin servernya ya...                 ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('');
});
