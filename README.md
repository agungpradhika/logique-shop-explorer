# Shop Explorer

Aplikasi React + TypeScript untuk menjelajah produk dari Platzi Fake Store API, melihat detail, dan mengelola cart dengan pembaruan optimis.

## Menjalankan Proyek

1) Instal dependensi:
```bash
npm install
```
2) Jalankan di mode pengembangan:
```bash
npm run dev
```
3) Build produksi + cek tipe:
```bash
npm run build
```

## Fitur
- Product list dengan pencarian judul, filter kategori, dan paginasi client-side.
- Product detail dengan informasi lengkap dan tombol “Add to Cart” (optimistic update + rollback saat API gagal).
- Cart terpisah: ubah qty, hapus item, subtotal/total, dan persist di `localStorage`.
- UI modern dengan Chakra UI v2, theme kustom (Space Grotesk), dan layout responsif.
- Routing React Router (list/detail/cart) + data fetching via TanStack Query.

## Catatan Teknis
- Normalisasi kategori agar selalu string (menghindari duplikasi key).
- Cart menggunakan context + reducer; snapshot cart disimpan saat mutasi untuk rollback aman.
- API `getProducts` memakai query limit 200 supaya lebih banyak data dimuat.

## Saran Lanjutan
- Tambah tes (React Testing Library + MSW).
- Tambah pagination server-side atau infinite scroll jika API mendukung.
