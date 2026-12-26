# Muhammad Hanif Hilmi — Personal Portfolio

Website portofolio minimalis bergaya editorial monochrome sketch untuk **Muhammad Hanif Hilmi** (Mahasiswa S1 Teknik Informatika, Universitas Duta Bangsa Surakarta — IPK 3.78/4.00). Menggabungkan pengalaman dari **CV Web Development & AI/ML** serta **CV IoT & Embedded Systems**.

## Fitur Utama

- **Desain Minimalis & Editorial Sketch**: Palet putih bersih, tipografi Sans + Editorial Serif (`Instrument Serif`) dengan efek mengetik (*typing cursor*), serta 7 ilustrasi *monochrome ink-sketch* kustom (1 ilustrasi hero + 6 ilustrasi proyek).
- **Floating Pill Navbar**: Navigasi kapsul melayang dengan indikator aktif `layoutId` dari Framer Motion yang mengikuti posisi scroll secara otomatis.
- **Bilingual Toggle (`ID / EN`)**: Pengunjung dapat beralih antara Bahasa Indonesia dan Bahasa Inggris secara instan.
- **Hero Art / Photo Switcher**: Beralih mulus antara ilustrasi *sketch* bergaya editorial dan foto formal asli.
- **Filter Proyek & Modal Detail**: 6 proyek dari kedua CV (`Web Dev`, `AI / ML`, `IoT & Embedded`) dengan animasi filter & modal studi kasus.
- **Lihat & Unduh CV (2 Track)**: Modal pratinjau CV dengan tab **CV Web Dev & AI/ML** dan **CV IoT & Embedded**, siap cetak atau simpan sebagai PDF langsung dari browser (`Print / Save PDF`).
- **Kontak Interaktif**: Salin email satu klik, formulir kirim via Email (`mailto:`), dan integrasi langsung ke WhatsApp.
- **Siap Deploy ke Vercel**: Sudah dilengkapi konfigurasi `vercel.json`.

## Teknologi

- React 19 + TypeScript
- Vite 6
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Menjalankan di Lokal

```bash
npm install
npm run dev
```

## Build Produksi

```bash
npm run build
npm run preview
```

## Deploy ke Vercel

1. Push folder ini ke repository GitHub.
2. Buka [vercel.com](https://vercel.com), klik **Add New Project**, lalu pilih repository tersebut.
3. Framework Preset akan terdeteksi otomatis sebagai **Vite** (`Build Command: npm run build`, `Output Directory: dist`).
4. Klik **Deploy** — selesai!
