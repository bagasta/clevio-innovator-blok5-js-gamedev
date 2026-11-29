// ===== Tebak Angka Kiko =====
// 1) VARIABEL: tempat menyimpan data game
let angkaRahasia = Math.floor(Math.random() * 100) + 1; // angka acak 1-100
let nyawa = 7;            // kesempatan menebak
let riwayat = [];         // daftar tebakan
const NYAWA_MAX = 7;

// 2) AMBIL ELEMEN HTML supaya bisa diubah lewat JavaScript
const inputTebakan = document.getElementById("inputTebakan");
const tombolTebak  = document.getElementById("tombolTebak");
const tombolUlang  = document.getElementById("tombolUlang");
const pesan        = document.getElementById("pesan");
const teksRiwayat  = document.getElementById("riwayat");
const kiko         = document.getElementById("kiko");
const kotakNyawa   = document.getElementById("nyawa");

// Suara (aset CC0 Kenney)
const suaraBenar = new Audio("assets/sfx_magic.ogg");
const suaraSalah = new Audio("assets/sfx_hurt.ogg");
const suaraDekat = new Audio("assets/sfx_coin.ogg");

// 3) FUNCTION: tampilkan hati sesuai sisa nyawa
function gambarNyawa() {
  kotakNyawa.innerHTML = "";
  for (let i = 0; i < NYAWA_MAX; i++) {
    const hati = document.createElement("img");
    hati.src = i < nyawa ? "assets/hud_heart.png" : "assets/hud_heart_empty.png";
    kotakNyawa.appendChild(hati);
  }
}

// 4) FUNCTION utama: cek tebakan pemain
function cekTebakan() {
  const tebakan = Number(inputTebakan.value);

  // Validasi: angka harus 1 sampai 100
  if (tebakan < 1 || tebakan > 100) {
    pesan.textContent = "Masukkan angka 1 sampai 100 ya!";
    return;
  }

  riwayat.push(tebakan);
  teksRiwayat.textContent = "Tebakanmu: " + riwayat.join(", ");

  // 5) PERCABANGAN if / else if / else
  if (tebakan === angkaRahasia) {
    pesan.textContent = "BENAR! Angkanya " + angkaRahasia + ". Hebat!";
    kiko.src = "assets/character_green_jump.png";
    kiko.classList.add("lompat");
    suaraBenar.play();
    selesai();
    return;
  } else if (tebakan > angkaRahasia) {
    pesan.textContent = tebakan + " terlalu BESAR. Coba lebih kecil!";
  } else {
    pesan.textContent = tebakan + " terlalu KECIL. Coba lebih besar!";
  }

  nyawa = nyawa - 1;
  gambarNyawa();

  if (Math.abs(tebakan - angkaRahasia) <= 5) {
    pesan.textContent += " (Sudah dekat!)";
    suaraDekat.play();
  } else {
    suaraSalah.play();
  }

  if (nyawa === 0) {
    pesan.textContent = "Nyawa habis! Angka rahasianya " + angkaRahasia;
    kiko.src = "assets/character_green_hit.png";
    selesai();
  }

  inputTebakan.value = "";
  inputTebakan.focus();
}

// 6) FUNCTION: game selesai, kunci tombol
function selesai() {
  tombolTebak.disabled = true;
  inputTebakan.disabled = true;
  tombolUlang.style.display = "block";
}

// 7) FUNCTION: mulai ulang game
function mainLagi() {
  angkaRahasia = Math.floor(Math.random() * 100) + 1;
  nyawa = NYAWA_MAX;
  riwayat = [];
  tombolTebak.disabled = false;
  inputTebakan.disabled = false;
  inputTebakan.value = "";
  tombolUlang.style.display = "none";
  kiko.src = "assets/character_green_idle.png";
  kiko.classList.remove("lompat");
  pesan.textContent = "Ketik tebakanmu lalu klik Tebak!";
  teksRiwayat.textContent = "Tebakanmu: -";
  gambarNyawa();
  inputTebakan.focus();
}

// 8) EVENT: jalankan function saat tombol diklik / Enter ditekan
tombolTebak.addEventListener("click", cekTebakan);
tombolUlang.addEventListener("click", mainLagi);
inputTebakan.addEventListener("keydown", function (e) {
  if (e.key === "Enter") cekTebakan();
});

gambarNyawa();
