/**
 * Home Page Component
 * Halaman utama untuk input dan menampilkan data barang
 * Standalone Component dengan integrasi backend Express.js
 */

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonIcon,
  IonNote
} from '@ionic/angular/standalone';

// Import service dan interface Barang
import { BarangService, Barang } from '../services/barang.service';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  // Import module yang diperlukan untuk Standalone Component
  imports: [
    CommonModule,       // Untuk *ngFor, *ngIf, dll
    FormsModule,        // Untuk two-way binding [(ngModel)]
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonItem,
    IonLabel,
    IonInput,
    IonButton,
    IonList,
    IonIcon,
    IonNote
  ],
})
export class HomePage implements OnInit {

  // ============ VARIABEL INPUT ============
  // Variable untuk menyimpan input nama barang dari user
  txtNama: string = '';

  // Variable untuk menyimpan input harga barang dari user
  txtHarga: number | null = null;

  // ============ VARIABEL LIST ============
  // Array untuk menyimpan daftar barang dari server
  daftarBarang: Barang[] = [];

  // Variable untuk status loading
  sedangMemuat: boolean = false;

  constructor(private barangServ: BarangService) {
    // Logging untuk memastikan component terinisialisasi
    console.log('[HomePage] Component berhasil diinisialisasi');
  }

  /**
   * Lifecycle hook - dipanggil saat component pertama kali dibuka
   * Digunakan untuk memuat data barang dari server
   */
  ngOnInit(): void {
    console.log('[HomePage] ngOnInit - Memulai load data barang...');
    this.muatDataBarang();
  }

  /**
   * Fungsi untuk memuat/refresh data barang dari server
   * Memanggil getBarang() dari BarangService
   */
  muatDataBarang(): void {
    this.sedangMemuat = true;
    console.log('[HomePage] Sedang mengambil data dari server...');

    this.barangServ.getBarang().subscribe({
      // Callback jika request sukses
      next: (respon: Barang[]) => {
        this.daftarBarang = respon;
        this.sedangMemuat = false;
        console.log('[HomePage] ✅ Data berhasil dimuat:', this.daftarBarang);
        console.log('[HomePage] Total barang:', this.daftarBarang.length);
      },
      // Callback jika request gagal
      error: (err) => {
        this.sedangMemuat = false;
        console.log('[HomePage] ❌ GAGAL memuat data barang!');
        console.log('[HomePage] Pesan error:', err.message);
        console.log('[HomePage] Status:', err.status);
        console.log('[HomePage] Full error:', err);
        console.log('[HomePage] 💡 Pastikan server Express.js berjalan di http://localhost:3000');
      }
    });
  }

  /**
   * Fungsi untuk mengirim data barang baru ke server
   * Melakukan validasi sebelum mengirim
   */
  simpanKeServer(): void {
    console.log('[HomePage] Tombol Simpan ditekan');

    // ============ VALIDASI INPUT ============
    // Cek apakah nama barang kosong
    if (!this.txtNama || this.txtNama.trim() === '') {
      console.log('[HomePage] ⚠️ Validasi gagal: Nama barang kosong!');
      alert('Nama barang tidak boleh kosong!');
      return;
    }

    // Cek apakah harga kosong atau bukan angka valid
    if (this.txtHarga === null || this.txtHarga <= 0) {
      console.log('[HomePage] ⚠️ Validasi gagal: Harga tidak valid!');
      alert('Harga harus diisi dengan angka lebih dari 0!');
      return;
    }

    // ============ SIAPKAN DATA ============
    // Format sesuai dengan backend: nama_barang, harga
    const dataBarangBaru: Barang = {
      nama_barang: this.txtNama.trim(),  // Field sesuai format backend
      harga: this.txtHarga
    };

    console.log('[HomePage] Data yang akan dikirim:', dataBarangBaru);

    // ============ KIRIM KE SERVER ============
    this.barangServ.tambahBarang(dataBarangBaru).subscribe({
      // Callback jika request sukses
      next: (respon) => {
        console.log('[HomePage] ✅ Data berhasil disimpan ke server!');
        console.log('[HomePage] Response server:', respon);

        // Reset form input setelah berhasil
        this.txtNama = '';
        this.txtHarga = null;

        // Muat ulang data untuk menampilkan data terbaru
        this.muatDataBarang();

        alert('Data barang berhasil disimpan!');
      },
      // Callback jika request gagal
      error: (err) => {
        console.log('[HomePage] ❌ GAGAL menyimpan data barang!');
        console.log('[HomePage] Pesan error:', err.message);
        console.log('[HomePage] Status:', err.status);
        console.log('[HomePage] Full error:', err);
        console.log('[HomePage] 💡 Pastikan server Express.js berjalan di http://localhost:3000');
        alert('Gagal menyimpan data! Cek console untuk detail error.');
      }
    });
  }
}
