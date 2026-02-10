/**
 * Barang Service
 * Service untuk mengelola data barang dari backend Express.js
 * Menggunakan HttpClient untuk komunikasi HTTP
 * 
 * CATATAN: Format data disesuaikan dengan backend yang ada:
 * - Backend menggunakan field "nama_barang" (bukan "nama")
 * - Response GET berbentuk: { sukses, pesan, jumlah_barang, data: [] }
 */

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

// Interface untuk tipe data Barang sesuai format backend
export interface Barang {
  id?: number;
  nama_barang: string;  // Field sesuai dengan backend
  harga: number;
}

// Interface untuk response dari backend
export interface ResponseServer {
  sukses: boolean;
  pesan: string;
  jumlah_barang?: number;
  data: Barang[] | Barang;
}

@Injectable({
  providedIn: 'root' // Service tersedia di seluruh aplikasi
})
export class BarangService {

  // Base URL endpoint backend Express.js
  private readonly urlServer: string = 'http://localhost:3000/api/barang';

  constructor(private http: HttpClient) {
    // Logging untuk memastikan service terinisialisasi
    console.log('[BarangService] Service berhasil diinisialisasi');
    console.log('[BarangService] Target API:', this.urlServer);
  }

  /**
   * Fungsi untuk mengambil semua data barang dari server
   * Backend mengembalikan: { sukses, pesan, jumlah_barang, data: [] }
   * Kita extract field "data" saja untuk digunakan di component
   * @returns Observable array data Barang
   */
  getBarang(): Observable<Barang[]> {
    console.log('[BarangService] Memuat data barang dari server...');
    return this.http.get<ResponseServer>(this.urlServer).pipe(
      // Extract field "data" dari response backend
      map((response: ResponseServer) => {
        console.log('[BarangService] Response dari server:', response);
        return response.data as Barang[];
      })
    );
  }

  /**
   * Fungsi untuk menambah data barang baru ke server
   * Backend mengharapkan: { nama_barang, harga }
   * @param dataBarang - Object berisi nama_barang dan harga barang
   * @returns Observable response dari server
   */
  tambahBarang(dataBarang: Barang): Observable<ResponseServer> {
    console.log('[BarangService] Mengirim data barang baru:', dataBarang);
    return this.http.post<ResponseServer>(this.urlServer, dataBarang);
  }
}
