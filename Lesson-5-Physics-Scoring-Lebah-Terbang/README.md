# Lesson 5: Advance Physics & Scoring - Lebah Terbang

**Kurikulum:** Innovator Blok 5 (Advance Game Development, HTML + JS), Lesson 40 di sheet kurikulum · Individu · 3 pertemuan · Sulit

Game ala Flappy: lebah jatuh oleh gravitasi, SPASI/klik untuk mengepak, lewati celah tiang, bonus koin, dan rekor tersimpan di `localStorage`. Belajar gravitasi, kecepatan, skor, dan rekor.

## File di folder ini

- `game.js`
- `index.html`

Gambar & suara **tidak** disimpan di repo ini. Game butuh folder `assets/`, jadi download dulu zip-nya (langkah di bawah).

## 1. Download aset (wajib)

- Zip aset: [Lesson5_Assets_Lebah_Terbang.zip](https://drive.google.com/file/d/1LZzPcOALjLFXA062tRXhMeRQpa_wipNf/view?usp=sharing)
- Folder Drive lesson ini: [Lesson 5](https://drive.google.com/drive/folders/1AI5IBTajzKuXM2Ua02FgB-Bjq1UCuVqA?usp=sharing)

Ekstrak zip **ke dalam folder ini** (`Lesson-5-Physics-Scoring-Lebah-Terbang/`). Zip sudah berisi folder `assets/`, jadi hasilnya harus seperti ini:

```
Lesson-5-Physics-Scoring-Lebah-Terbang/
├── assets/          ← dari zip
├── game.js
├── index.html
└── README.md
```

Jangan sampai jadi `assets/assets/...` atau `Lesson5_Assets_Lebah_Terbang/assets/...`. Kalau begitu, pindahkan folder `assets` supaya sejajar dengan `index.html`.

## 2. Jalankan dengan Live Server

1. Buka folder `Lesson-5-Physics-Scoring-Lebah-Terbang` di VS Code (File → Open Folder...).
2. Pasang extension **Live Server** (Ritwick Dey) kalau belum ada.
3. Klik **Go Live** di pojok kanan bawah VS Code (tulisan berubah jadi `Port : 5500`).
4. Chrome terbuka di `http://127.0.0.1:5500/index.html`. Selamat bermain!

Gambar tidak muncul? Cek folder `assets/` sudah sejajar dengan `index.html`, lalu buka F12 → Console untuk melihat error.

## Lisensi aset

Aset dari [Kenney](https://kenney.nl) New Platformer Pack, lisensi CC0 (domain publik). Lihat `assets/LISENSI_ASET.txt` di dalam zip.
