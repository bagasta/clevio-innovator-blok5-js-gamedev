# Lesson 3: Game Loops & Controls - Pong Arena

**Kurikulum:** Innovator Blok 5 (Advance Game Development, HTML + JS), Lesson 38 di sheet kurikulum · Individu · 3 pertemuan · Menengah

Game arcade Pong untuk 2 pemain (W/S dan ↑/↓), SPASI untuk mulai/jeda, bola memantul makin cepat, siapa duluan 5 poin menang. Belajar game loop, kecepatan vx/vy, pantulan, dan status game.

## File di folder ini

- `game.js`
- `index.html`

Gambar & suara **tidak** disimpan di repo ini. Game butuh folder `assets/`, jadi download dulu zip-nya (langkah di bawah).

## 1. Download aset (wajib)

- Zip aset: [Lesson3_Assets_Pong_Arena.zip](https://drive.google.com/file/d/1kVwY20zvrYX0ZONV7K6lfpcerceJRdOw/view?usp=sharing)
- Folder Drive lesson ini: [Lesson 3](https://drive.google.com/drive/folders/1KVDrRUdmXp55iRwCHcZziyL0nDmtbZXw?usp=sharing)

Ekstrak zip **ke dalam folder ini** (`Lesson-3-Game-Loops-Controls-Pong-Arena/`). Zip sudah berisi folder `assets/`, jadi hasilnya harus seperti ini:

```
Lesson-3-Game-Loops-Controls-Pong-Arena/
├── assets/          ← dari zip
├── game.js
├── index.html
└── README.md
```

Jangan sampai jadi `assets/assets/...` atau `Lesson3_Assets_Pong_Arena/assets/...`. Kalau begitu, pindahkan folder `assets` supaya sejajar dengan `index.html`.

## 2. Jalankan dengan Live Server

1. Buka folder `Lesson-3-Game-Loops-Controls-Pong-Arena` di VS Code (File → Open Folder...).
2. Pasang extension **Live Server** (Ritwick Dey) kalau belum ada.
3. Klik **Go Live** di pojok kanan bawah VS Code (tulisan berubah jadi `Port : 5500`).
4. Chrome terbuka di `http://127.0.0.1:5500/index.html`. Selamat bermain!

Gambar tidak muncul? Cek folder `assets/` sudah sejajar dengan `index.html`, lalu buka F12 → Console untuk melihat error.

## Lisensi aset

Aset dari [Kenney](https://kenney.nl) New Platformer Pack, lisensi CC0 (domain publik). Lihat `assets/LISENSI_ASET.txt` di dalam zip.
