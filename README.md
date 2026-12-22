# Fiqri Albani — Portfolio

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
