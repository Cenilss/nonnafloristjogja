# Nonna Florist Jogja

Website profil bisnis dan katalog digital UMKM **Nonna Florist Jogja** (*"Bunga untuk Setiap Cerita"*), penyedia layanan pembuatan dan pengiriman karangan bunga papan cepat di wilayah Yogyakarta dan sekitarnya.

🌐 **Live Website:** [https://nonnafloristjogja.vercel.app](https://nonnafloristjogja.vercel.app)

---

## Layanan & Produk
Melayani pemesanan dan pengiriman berbagai rangkaian bunga papan custom untuk acara:
- Karangan Bunga Grand Opening & Peresmian
- Karangan Bunga Turut Berduka Cita
- Karangan Bunga Happy Wedding & Anniversary
- Karangan Bunga Wisuda & Ucapan Selamat

---

## Fitur Utama Website
- **Katalog Produk Interaktif:** Filter produk berdasarkan kategori acara dengan tombol pemesanan langsung menuju WhatsApp Admin beserta pesan otomatis.
- **Admin Dashboard Terintegrasi (`/admin`):** Panel pengelolaan konten mandiri tanpa database eksternal—pemilik toko dapat mengubah logo, banner, katalog produk, harga, keunggulan layanan, testimoni, warna tema, hingga titik Google Maps langsung dari browser.
- **Serverless GitHub CMS:** Setiap perubahan konten dan unggahan foto dari halaman `/admin` otomatis di-commit ke repositori GitHub menggunakan GitHub REST API dan memicu pembaruan otomatis di Vercel.
- **Testimoni Fleksibel:** Mendukung ulasan berbentuk teks maupun tangkapan layar (*screenshot*) chat WhatsApp dengan fitur *lightbox* serta sakelar aktif/sembunyikan (*hide/show*) dari admin panel.
- **Integrasi Lokasi & Kontak:** Dilengkapi embed peta Google Maps interaktif, informasi jam operasional, tautan Instagram resmi, dan tombol konsultasi cepat via WhatsApp.

---

## Teknologi yang Digunakan
- **Framework:** Next.js 15 (App Router) & React 19
- **Bahasa Pemrograman:** TypeScript
- **Styling:** Tailwind CSS & Lucide React Icons
- **Penyimpanan Data & Aset:** `data.json` + GitHub Contents API (`public/assets/`)
- **Deployment:** Vercel

---

## Struktur Proyek

```text
nonnafloristjogja/
├── public/
│   └── assets/                  # Aset gambar logo, banner, produk, dan testimoni
├── src/
│   ├── app/
│   │   ├── admin/               # Halaman login dan dashboard pengelola konten
│   │   ├── api/                 # API Routes untuk autentikasi, konten JSON, dan upload gambar
│   │   ├── globals.css          # Konfigurasi gaya global Tailwind CSS
│   │   ├── layout.tsx           # Layout utama, font, dan metadata SEO
│   │   └── page.tsx             # Halaman utama website
│   ├── components/
│   │   ├── AdminDashboard.tsx   # Antarmuka panel admin
│   │   └── LandingPage.tsx      # Antarmuka halaman depan pengunjung
│   ├── lib/
│   │   ├── auth.ts              # Manajemen sesi dan cookie login admin
│   │   ├── content.ts           # Pembacaan dan penyimpanan data situs
│   │   └── github.ts            # Integrasi auto-commit ke GitHub API
│   └── types/
│       └── site.ts              # Definisi tipe TypeScript untuk data situs
├── data.json                    # Sumber data utama konten website
├── next.config.ts               # Konfigurasi Next.js
└── package.json                 # Daftar dependensi dan skrip proyek