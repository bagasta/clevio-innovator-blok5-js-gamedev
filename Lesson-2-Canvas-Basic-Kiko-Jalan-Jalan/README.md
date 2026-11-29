# Lesson 2: Canvas Basic - Kiko Jalan-Jalan

**Kurikulum:** Innovator Blok 5 (Advance Game Development, HTML + JS), Lesson 37 di sheet kurikulum · Individu · 3 pertemuan · Menengah

Menggambar dunia game di `<canvas>` (langit, matahari, awan, bukit, rumput) lalu menggerakkan Kiko dengan ← → (Shift = lari), lengkap dengan animasi kaki dan berbalik arah. Belajar koordinat canvas, `fillRect`, `arc`, `drawImage`, object, keyboard, dan `requestAnimationFrame`.

## File di folder ini

- `game.js`
- `index.html`

Gambar & suara **tidak** disimpan di repo ini. Game butuh folder `assets/`, jadi download dulu zip-nya (langkah di bawah).

## 1. Download aset (wajib)

- Zip aset: [Lesson2_Assets_Kiko_Jalan_Jalan.zip](https://drive.google.com/file/d/1_7Y83hNyJbFkn0DGgnf8nD1hf8XpuT7G/view?usp=sharing)
- Folder Drive lesson ini: [Lesson 2](https://drive.google.com/drive/folders/1oLtDNu8ke8KGrcPp-SQycoTii94sQWqe?usp=sharing)

Ekstrak zip **ke dalam folder ini** (`Lesson-2-Canvas-Basic-Kiko-Jalan-Jalan/`). Zip sudah berisi folder `assets/`, jadi hasilnya harus seperti ini:

```
Lesson-2-Canvas-Basic-Kiko-Jalan-Jalan/
├── assets/          ← dari zip
├── game.js
├── index.html
└── README.md
```

Jangan sampai jadi `assets/assets/...` atau `Lesson2_Assets_Kiko_Jalan_Jalan/assets/...`. Kalau begitu, pindahkan folder `assets` supaya sejajar dengan `index.html`.

## 2. Jalankan dengan Live Server

1. Buka folder `Lesson-2-Canvas-Basic-Kiko-Jalan-Jalan` di VS Code (File → Open Folder...).
2. Pasang extension **Live Server** (Ritwick Dey) kalau belum ada.
3. Klik **Go Live** di pojok kanan bawah VS Code (tulisan berubah jadi `Port : 5500`).
4. Chrome terbuka di `http://127.0.0.1:5500/index.html`. Selamat bermain!

Gambar tidak muncul? Cek folder `assets/` sudah sejajar dengan `index.html`, lalu buka F12 → Console untuk melihat error.

## Lisensi aset

Aset dari [Kenney](https://kenney.nl) New Platformer Pack, lisensi CC0 (domain publik). Lihat `assets/LISENSI_ASET.txt` di dalam zip.
