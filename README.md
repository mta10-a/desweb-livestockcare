# LivestockCare

Website informasi kesehatan dan perawatan hewan ternak.

## Teknologi

- **Vue 3** — Composition API dengan `<script setup>`
- **Vue Router 4** — routing halaman + detail dinamis
- **Tailwind CSS 4** — styling utility-first via `@tailwindcss/vite` (npm)
- **Vite 6** — dev server & build
- **Poppins** — font dari Google Fonts

## Fitur

- 7 halaman: Home, About, Hewan, Detail Hewan, Penyakit, Detail Penyakit, Tips
- Routing dinamis: `/hewan/:slug` dan `/penyakit/:slug`
- Pencarian penyakit dan filter jenis hewan (Semua / Sapi / Kambing / Ayam)
- Filter tersinkron dengan URL (`/penyakit?hewan=sapi`) sehingga bisa dibagikan/di-refresh
- Navigasi aktif otomatis di navbar
- Layout responsif (desktop, tablet, mobile) dengan menu hamburger
- Konten terpusat di `src/data/` agar mudah diperbarui

## Menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.

Build produksi:

```bash
npm run build
npm run preview
```