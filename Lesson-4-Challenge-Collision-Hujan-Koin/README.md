# Lesson 4: Challenge: Collision System - Hujan Koin di Hutan Jamur

**Kurikulum:** Innovator Blok 5 (Advance Game Development, HTML + JS), Lesson 39 di sheet kurikulum · Tim · 3 pertemuan · Menengah

Challenge tim: Kiko menangkap koin, permata, dan hati yang jatuh, sambil menghindari bom (3 nyawa). Tekan H untuk melihat hitbox. Belajar tabrakan kotak (AABB), hitbox, dan reaksi tiap jenis benda.

## File di folder ini

- `game.js`
- `index.html`

Gambar & suara **tidak** disimpan di repo ini. Game butuh folder `assets/`, jadi download dulu zip-nya (langkah di bawah).

## 1. Download aset (wajib)

- Zip aset: [Lesson4_Assets_Hujan_Koin.zip](https://drive.google.com/file/d/14yL_8D0GC16yG-GLEsE2hZ2OK4CzVhUH/view?usp=sharing)
- Folder Drive lesson ini: [Lesson 4](https://drive.google.com/drive/folders/1gMEh-5WANjXlAGlXvJkrQETp9H2SmC65?usp=sharing)

Ekstrak zip **ke dalam folder ini** (`Lesson-4-Challenge-Collision-Hujan-Koin/`). Zip sudah berisi folder `assets/`, jadi hasilnya harus seperti ini:

```
Lesson-4-Challenge-Collision-Hujan-Koin/
├── assets/          ← dari zip
├── game.js
├── index.html
└── README.md
```

Jangan sampai jadi `assets/assets/...` atau `Lesson4_Assets_Hujan_Koin/assets/...`. Kalau begitu, pindahkan folder `assets` supaya sejajar dengan `index.html`.

## 2. Jalankan dengan Live Server

1. Buka folder `Lesson-4-Challenge-Collision-Hujan-Koin` di VS Code (File → Open Folder...).
2. Pasang extension **Live Server** (Ritwick Dey) kalau belum ada.
3. Klik **Go Live** di pojok kanan bawah VS Code (tulisan berubah jadi `Port : 5500`).
4. Chrome terbuka di `http://127.0.0.1:5500/index.html`. Selamat bermain!

Gambar tidak muncul? Cek folder `assets/` sudah sejajar dengan `index.html`, lalu buka F12 → Console untuk melihat error.

## Lisensi aset

Aset dari [Kenney](https://kenney.nl) New Platformer Pack, lisensi CC0 (domain publik). Lihat `assets/LISENSI_ASET.txt` di dalam zip.
