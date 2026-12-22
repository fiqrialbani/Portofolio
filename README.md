# Fiqri Albani — Portfolio

Portofolio satu halaman yang dimigrasikan dari `src/test.html` ke **React + TypeScript** (Vite + Tailwind CSS) tanpa mengubah desain, komponen, teks, maupun perilakunya.

## Menjalankan proyek

```bash
npm install
npm run dev
```

Perintah lain:

```bash
npm run build      # type-check TypeScript + build produksi ke dist/
npm run preview    # pratinjau hasil build
npm run typecheck  # jalankan TypeScript type-check saja
```

## Struktur

```
index.html                     # Entry HTML (font, title, body classes)
tailwind.config.js             # Konfigurasi tema dari test.html
postcss.config.js
vite.config.ts
tsconfig.json
src/
  main.tsx                     # Bootstrap React
  App.tsx                      # Komposisi halaman + state bahasa
  index.css                    # Tailwind + CSS kustom (grid, shadow, brutal-btn, dll.)
  i18n.ts                      # Kamus terjemahan EN/ID
  assets/
    profile.webp               # Foto profil
    projects/                  # Screenshot project (taskhub.jpg, kkgames.jpg, ruangku.jpg)
  components/
    Header.tsx                 # Navigasi, language switcher, tombol Contact Me
    Hero.tsx                   # Hero 2 kolom + kartu profil
    Skills.tsx                 # Panel Skills + grid 6 kategori
    About.tsx                  # Tentang saya + 3 pilar fokus
    Projects.tsx               # Featured projects + carousel (prev/next/dot)
    Certifications.tsx         # Panel sertifikasi
    Contact.tsx                # CTA kontak
    Footer.tsx                 # Footer
  test.html                    # File HTML asli (disimpan sebagai referensi)
```

## Catatan migrasi

- Semua markup, class Tailwind, atribut `data-*`, `aria-*`, dan ID dari `test.html` dipertahankan.
- Interaksi yang sebelumnya memakai script global (`setLang`, `goProject`, `nextProject`, `prevProject`) dipindahkan ke state React.
- Konfigurasi Tailwind dari `<script id="tailwind-config">` dipindahkan ke `tailwind.config.js` (termasuk plugin `forms` dan `container-queries`).
- CSS kustom dari `<style>` dipindahkan ke `src/index.css`.
- Foto profil dan ketiga foto project memakai file lokal di `src/assets/` (tidak lagi memakai URL eksternal).
