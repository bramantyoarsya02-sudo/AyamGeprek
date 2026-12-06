# Geprek-in Aja — Pagelaran Ciomas

Website full-stack resmi **Geprek-in Aja Pagelaran Ciomas** dibangun dengan **Next.js App Router**, **Tailwind CSS**, dan animasi editorial dari **React Bits (`@react-bits`)**.

## Fitur Utama
- **Beranda (`/`)**: Hero carousel 3 slide dengan navbar transparan simetris, promo interaktif, 8 Menu Favorit, video teaser + counter statistik animasi, artikel *Dari Dapur Kami*, dan galeri Instagram.
- **Tentang Kami (`/tentang-kami`)**: Cerita dapur, statistik animasi (`CountUp`), kartu tim chef 3D flip (`TiltedCard`), dan ulasan pelanggan.
- **Daftar Menu (`/menu`)**: Filter kategori, pencarian live, modal pilih Level Pedas 1–5, dan keranjang belanja interaktif.
- **Kontak & Lokasi (`/kontak`)**: Peta Google Maps interaktif Pagelaran Ciomas, dual WhatsApp (`0896-6798-1666` & `0818-0617-6666`), dan form pemesanan katering.
- **Panel Dapur Admin (`/admin`)**: Pantau pesanan masuk, ubah status pesanan, kelola stok/tambah menu, dan baca permintaan katering.
- **REST API (`/api/*`)**: `/api/menu`, `/api/orders`, `/api/inquiries`, `/api/reviews`, `/api/articles`, `/api/storefront`.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## Deploy ke Vercel

Project ini sudah siap langsung di-deploy ke **Vercel** melalui integrasi GitHub (*Import Git Repository*) atau Vercel CLI (`vercel --prod`).
