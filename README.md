# 📦 Aplikasi Inventaris Toko (Ionic + Express.js)

Project ini adalah tugas mata kuliah **Pemrograman Bergerak** (Pertemuan 9). Aplikasi ini mengintegrasikan **Frontend Mobile** menggunakan Ionic Framework (Angular Standalone) dengan **Backend API** sederhana menggunakan Express.js.

---

## 🚀 Fitur Utama

1.  **Menampilkan Data Barang**: Mengambil data inventaris dari server backend.
2.  **Menambah Barang Baru**: Mengirim data inputan user ke server backend.
3.  **Real-time Update**: List barang otomatis terupdate setelah penambahan data.
4.  **Validasi Input**: Mencegah input kosong atau harga tidak valid.
5.  **Status Loading**: Indikator visual saat memuat data.

---

## 🛠️ Teknologi yang Digunakan

### **Frontend (Mobile App)**
*   **Framework**: Ionic 7 + Angular 17+ (Standalone Components)
*   **HTTP Client**: Angular HttpClient
*   **UI Components**: IonCard, IonList, IonInput, dsb.

### **Backend (API Server)**
*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Middleware**: CORS (untuk akses lintas domain), Body-Parser

---

## 📂 Struktur Folder

Project ini terdiri dari dua bagian utama:

1.  **`tugas-api-toko/`** → Folder Backend (Server Express.js)
2.  **`aplikasi-inventaris-toko-sederhana/`** → Folder Frontend (Aplikasi Ionic)

---

## ⚙️ Cara Instalasi & Menjalankan

Ikuti langkah-langkah berikut untuk menjalankan aplikasi di komputer lokal Anda.

### 1. Persiapan (Prerequisites)
Pastikan Anda sudah menginstall:
*   [Node.js](https://nodejs.org/) (LTS Version)
*   Ionic CLI: `npm install -g @ionic/cli`

### 2. Menjalankan Backend (Server API)

Buka terminal dan masuk ke folder server:

```bash
cd tugas-api-toko
```

Install dependency (jika belum):
```bash
npm install
```

Jalankan server:
```bash
node server.js
```

✅ **Output Sukses:**
Server akan berjalan di `http://localhost:3000` dan menampilkan log:
> 🚀 Server aktif di: http://localhost:3000
> 📦 Endpoint GET: /api/barang
> 📥 Endpoint POST: /api/barang

---

### 3. Menjalankan Frontend (Aplikasi Ionic)

Buka terminal **baru** (biarkan server tetap jalan) dan masuk ke folder aplikasi:

```bash
cd aplikasi-inventaris-toko-sederhana
```

Install dependency (jika belum):
```bash
npm install
```

Jalankan aplikasi di browser:
```bash
ionic serve
```

✅ **Output Sukses:**
Browser akan otomatis terbuka di `http://localhost:8100`.

---

## 📡 Dokumentasi API

Backend menyediakan dua endpoint utama:

### 1. Ambil Semua Data Barang (GET)
*   **URL**: `http://localhost:3000/api/barang`
*   **Method**: `GET`
*   **Response**:
    ```json
    {
      "sukses": true,
      "pesan": "Data barang berhasil diambil",
      "jumlah_barang": 1,
      "data": [
        {
          "id": 17092839283,
          "nama_barang": "Beras 5kg",
          "harga": 65000
        }
      ]
    }
    ```

### 2. Tambah Barang Baru (POST)
*   **URL**: `http://localhost:3000/api/barang`
*   **Method**: `POST`
*   **Body (JSON)**:
    ```json
    {
      "nama_barang": "Gula Pasir",
      "harga": 15000
    }
    ```
*   **Response**:
    ```json
    {
      "sukses": true,
      "pesan": "Mantap! Barang \"Gula Pasir\" udah masuk...",
      "data": { ... }
    }
    ```

---

## 📝 Catatan Penting

*   **CORS**: Server sudah dikonfigurasi untuk menerima request dari `http://localhost:8100` (Port default Ionic). Jika Anda mengubah port Ionic, pastikan update konfigurasi CORS di `server.js`.
*   **Data Persistence**: Data disimpan dalam memory (array JavaScript). Jika server dimatikan/restart, data akan kembali ke kondisi awal.

---

## 👨‍💻 Author

Dibuat untuk memenuhi tugas **Pemrograman Bergerak - Pertemuan 9**.
Semoga bermanfaat! 🚀
