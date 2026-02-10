/**
 * Main Entry Point Aplikasi Angular
 * Konfigurasi bootstrap untuk Standalone Application
 */

import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

// ⚠️ PENTING: Import provideHttpClient untuk mengaktifkan HttpClient
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),

    // ⚠️ PENTING: Tambahkan provideHttpClient() agar HttpClient bisa digunakan
    // Tanpa ini, HttpClient di service TIDAK akan bekerja!
    provideHttpClient(),
  ],
});
