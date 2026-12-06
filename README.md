# Geprek-in Aja — Pagelaran Ciomas

Website full-stack resmi **Geprek-in Aja Pagelaran Ciomas** dibangun dengan **Next.js App Router**, **Tailwind CSS**, **SQLite (`@libsql/client`)**, dan animasi editorial dari **React Bits (`@react-bits`)**.

## Fitur Utama
- **Beranda (`/`)**: Hero carousel 3 slide dengan navbar transparan simetris, promo interaktif, 8 Menu Favorit, video teaser + counter statistik animasi, artikel *Dari Dapur Kami*, galeri Instagram, dan kolom **Komentar & Ulasan Pelanggan** (SQLite).
- **Tentang Kami (`/tentang-kami`)**: Cerita dapur, statistik animasi (`CountUp`), kartu tim chef 3D flip (`TiltedCard`), dan ulasan pelanggan.
- **Daftar Menu (`/menu`)**: Filter kategori, pencarian live, modal pilih Level Pedas 1–5, dan keranjang belanja interaktif.
- **Kontak & Lokasi (`/kontak`)**: Peta Google Maps interaktif Pagelaran Ciomas, dual WhatsApp (`0896-6798-1666` & `0818-0617-6666`), dan form pemesanan katering.
- **Panel Dapur Admin (`/admin`)**: Pantau pesanan masuk, ubah status pesanan, kelola stok/tambah menu, baca permintaan katering, dan moderasi komentar pelanggan.

## Database SQLite
Seluruh input pengguna disimpan di tabel relasional SQLite (`menu_items`, `orders`, `order_items`, `inquiries`, `reviews`, `store_meta`):
- **Lokal:** Otomatis membuat file SQLite asli di `data/geprekin.sqlite`.
- **Vercel (Default):** Otomatis memakai `/tmp/geprekin.sqlite` tanpa perlu konfigurasi awal.
- **Vercel Permanen (Opsional — Turso SQLite Cloud):** Tambahkan Environment Variables berikut di Vercel Project Settings untuk SQLite cloud permanen gratis:
  ```env
  TURSO_DATABASE_URL=libsql://<nama-db>-<user>.turso.io
  TURSO_AUTH_TOKEN=<token-anda>
  ```

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.
