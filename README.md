# Valerya Technologies — Engineering Intelligent Solutions.

Situs resmi **PT Valerya Teknologi Indonesia** (`Valerya Technologies`), dibangun menggunakan **Next.js 16 App Router**, **React 19**, **TypeScript**, **Motion**, **Three.js + React Three Fiber**, dan **Static Export (`output: 'export'`)**.

## Arsitektur & Fitur Utama
- **Identitas & Tipografi Self-Hosted**: Palet resmi Valerya (`#0A2A5E`, `#B63A1D`, `#ECE7DD`, `#A8ADB3`, `#142137`) dengan font variabel lokal (`Schibsted Grotesk` & `Azeret Mono`) melalui `next/font/local` tanpa ketergantungan jaringan eksternal saat runtime.
- **Monogram Struktural 3D Presisi**: Rekonstruksi lima elemen geometri logo resmi Valerya menggunakan `THREE.ExtrudeGeometry`, pencahayaan lingkungan PBR prosedural (`PMREMGenerator`), kontrol interaktif (`Urai`, `Rangka`, `Putar/Jeda`, `Reset`), inspeksi komponen, serta fallback diagram CAD SVG ketika WebGL tidak tersedia.
- **Portofolio Produk Interaktif**:
  - **VANGUARD — Fleet Control Tower** (`/products/vanguard/`): Simulasi pelacakan unit, visualisasi koridor rute, geofencing, antrean dispatch, pencatatan insiden, serta riwayat perjalanan. Tautan kontekstual ke dashboard VANGUARD hanya ditempatkan pada halaman ini.
  - **NIRA — Navigasi Intelijen Risiko Armada** (`/products/nira/`): Simulasi triase percakapan kendala teknis, penyusunan tiket terstruktur, eskalasi mekanik, dan analitik operasional.
- **Kesiapan Produksi**: Metadata SEO per rute, JSON-LD `Organization`, Open Graph (`og-image.png`), `sitemap.xml`, `robots.txt`, dukungan `prefers-reduced-motion`, navigasi papan ketik, serta kompatibilitas ekspor statis penuh.

## Prasyarat Lingkungan
- **Node.js**: `>= 20.9.0` (direkomendasikan Node 22 LTS)
- **npm**: `>= 10`

## Perintah Pengembangan & Verifikasi

```sh
# 1. Instalasi dependensi secara deterministik
npm ci

# 2. Jalankan server pengembangan lokal
npm run dev

# 3. Pemeriksaan kualitas kode (ESLint + TypeScript strict check)
npm run check

# 4. Build produksi statis ke direktori out/
npm run build

# 5. Pratinjau hasil build produksi secara lokal di http://localhost:3000
npm run preview

# 6. Pengujian otomatis end-to-end (Playwright terhadap build produksi)
npm run test:e2e
```

## Panduan Deployment Produksi (Static Hosting)

Proyek ini menghasilkan berkas HTML/CSS/JS statis murni di dalam direktori `out/` dengan konfigurasi `trailingSlash: true` (setiap rute dirender sebagai `out/<rute>/index.html`). Tidak diperlukan server Node.js aktif, database, maupun variabel lingkungan rahasia untuk menyajikan situs ini.

### 1. Cloudflare Pages / Netlify / Vercel (Static)
- **Build command**: `npm ci && npm run build`
- **Publish / Output directory**: `out`
- Pastikan opsi **Trailing Slash** dibiarkan aktif agar struktur direktori `/studio/index.html`, `/products/index.html`, `/products/vanguard/index.html`, `/products/nira/index.html`, dan `/contact/index.html` terlayani langsung tanpa pengalihan berulang.

### 2. Nginx / Server Statis Mandiri
Salin isi direktori `out/` ke root dokumen web (mis. `/var/www/valerya`), lalu gunakan konfigurasi berikut:

```nginx
server {
    listen 80;
    server_name valerya.my.id;
    root /var/www/valerya;
    index index.html;

    location / {
        try_files $uri $uri/ =404;
    }

    error_page 404 /404.html;

    location ~* \.(woff2|webp|png|svg|pdf|css|js)$ {
        expires 30d;
        add_header Cache-Control "public, immutable";
    }
}
```

## Catatan Keamanan & Keterbukaan
- Seluruh peraga pada halaman produk menggunakan data fiktif lokal di sisi klien dan diberi penanda simulasi secara eksplisit.
- Tidak ada kredensial, kunci API, maupun mekanisme login otomatis ke lingkungan internal VANGUARD.
