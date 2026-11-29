// ===== KIKO LARI TERUS (Challenge: Endless Runner) =====
const canvas = document.getElementById("layar");
const ctx = canvas.getContext("2d");

function muatGambar(alamat) { const g = new Image(); g.src = alamat; return g; }
const gbr = {
  langit: muatGambar("assets/background_clouds.png"),
  gurun: muatGambar("assets/background_color_desert.png"),
  rumput: muatGambar("assets/terrain_grass_block_top.png"),
  lariA: muatGambar("assets/character_green_walk_a.png"),
  lariB: muatGambar("assets/character_green_walk_b.png"),
  lompat: muatGambar("assets/character_green_jump.png"),
  nunduk: muatGambar("assets/character_green_duck.png"),
  sakit: muatGambar("assets/character_green_hit.png"),
  slimeA: muatGambar("assets/slime_normal_walk_a.png"),
  slimeB: muatGambar("assets/slime_normal_walk_b.png"),
  lalatA: muatGambar("assets/fly_a.png"),
  lalatB: muatGambar("assets/fly_b.png"),
  kaktus: muatGambar("assets/cactus.png"),
  koin: muatGambar("assets/coin_gold.png"),
  hudKoin: muatGambar("assets/hud_coin.png")
};
const suara = {
  lompat: new Audio("assets/sfx_jump.ogg"), koin: new Audio("assets/sfx_coin.ogg"),
  tabrak: new Audio("assets/sfx_hurt.ogg"), rekor: new Audio("assets/sfx_magic.ogg")
};
function bunyi(n) { suara[n].currentTime = 0; suara[n].play(); }

// 1) PENGATURAN
const TANAH = 476;
const GRAVITASI = 0.8;
const LOMPATAN = -16;
const kiko = { x: 120, y: TANAH - 128, lebar: 128, tinggi: 128,
               vy: 0, diTanah: true, nunduk: false };
let rintangan = [], koin = [];
let laju = 6;                // kecepatan dunia (makin lama makin cepat)
let jarak = 0, jumlahKoin = 0, status = "mulai";
let rekor = Number(localStorage.getItem("rekorKiko")) || 0;
let hitungMuncul = 0, geser = { langit: 0, gurun: 0, tanah: 0 };

// 2) CONTROLS
const tombol = {};
document.addEventListener("keydown", function (e) {
  tombol[e.code] = true;
  if (e.code === "Space" || e.code === "ArrowUp") { e.preventDefault(); lompat(); }
  if (e.code === "Enter" && status !== "main") mulai();
});
document.addEventListener("keyup", function (e) { tombol[e.code] = false; });

function lompat() {
  if (status === "main" && kiko.diTanah) {
    kiko.vy = LOMPATAN;
    kiko.diTanah = false;
    bunyi("lompat");
  }
}
function mulai() {
  rintangan = []; koin = []; laju = 6; jarak = 0; jumlahKoin = 0; hitungMuncul = 0;
  kiko.y = TANAH - kiko.tinggi; kiko.vy = 0; kiko.diTanah = true; status = "main";
}

// 3) SPAWN: munculkan rintangan acak (tanpa akhir!)
function munculkanRintangan() {
  const acak = Math.random();
  const r = { jenis: "slime", x: canvas.width, y: TANAH - 64, lebar: 64, tinggi: 64 };
  if (acak > 0.45) r.jenis = "kaktus";
  if (acak > 0.75) { r.jenis = "lalat"; r.y = TANAH - 150; }   // lalat terbang
  rintangan.push(r);
  if (Math.random() < 0.6) {
    for (let i = 0; i < 3; i++) {
      const kx = canvas.width + 220 + i * 60;
      koin.push({ x: kx, y: TANAH - 230, lebar: 48, tinggi: 48 });
    }
  }
}

// 4) UPDATE
function update() {
  if (status !== "main") return;

  // fisika lompat
  kiko.vy += GRAVITASI;
  kiko.y += kiko.vy;
  if (kiko.y >= TANAH - kiko.tinggi) {     // mendarat
    kiko.y = TANAH - kiko.tinggi;
    kiko.vy = 0;
    kiko.diTanah = true;
  }
  kiko.nunduk = tombol["ArrowDown"] && kiko.diTanah;

  // dunia bergerak ke kiri (parallax: makin jauh makin pelan)
  geser.langit = (geser.langit + laju * 0.2) % 256;
  geser.gurun  = (geser.gurun  + laju * 0.5) % 256;
  geser.tanah  = (geser.tanah  + laju) % 64;

  hitungMuncul -= laju;
  if (hitungMuncul <= 0) {
    munculkanRintangan();
    hitungMuncul = 420 + Math.random() * 380;
  }

  for (const r of rintangan) r.x -= laju * (r.jenis === "slime" ? 1.2 : 1);
  for (const k of koin) k.x -= laju;
  rintangan = rintangan.filter(function (r) { return r.x > -80; });

  const kk = kotakKiko();
  for (const r of rintangan) {
    const kr = { x: r.x + 10, y: r.y + 14, lebar: 44, tinggi: 46 };
    if (tabrakan(kk, kr)) gameOver();
  }
  if (status !== "main") return;
  for (const k of koin) {
    if (!k.ambil && tabrakan(kk, k)) { k.ambil = true; jumlahKoin++; bunyi("koin"); }
  }
  koin = koin.filter(function (k) { return k.x > -60 && !k.ambil; });

  // SKOR jarak + level makin cepat
  jarak += laju / 10;
  laju = Math.min(16, 6 + jarak / 300);
}

function kotakKiko() {
  if (kiko.nunduk) return { x: kiko.x + 30, y: kiko.y + 70, lebar: 68, tinggi: 54 };
  return { x: kiko.x + 30, y: kiko.y + 40, lebar: 68, tinggi: 84 };
}
function tabrakan(a, b) {
  return a.x < b.x + b.lebar &&
         a.x + a.lebar > b.x &&
         a.y < b.y + b.tinggi &&
         a.y + a.tinggi > b.y;
}
function skorTotal() { return Math.floor(jarak) + jumlahKoin * 10; }

function gameOver() {
  status = "selesai";
  bunyi("tabrak");
  if (skorTotal() > rekor) {
    rekor = skorTotal();
    localStorage.setItem("rekorKiko", rekor);
    bunyi("rekor");
  }
}

// 5) DRAW
function draw() {
  for (let x = -geser.langit; x < canvas.width; x += 256) {
    ctx.drawImage(gbr.langit, x, -40, 256, 300);      // lapisan jauh
  }
  for (let x = -geser.gurun; x < canvas.width; x += 256) {
    ctx.drawImage(gbr.gurun, x, 220, 256, 256);       // lapisan tengah
  }
  for (let x = -geser.tanah; x < canvas.width; x += 64) {
    ctx.drawImage(gbr.rumput, x, TANAH, 64, 64);      // lapisan dekat
  }

  const kedip = Math.floor(Date.now() / 150) % 2;
  for (const r of rintangan) {
    let g = gbr.kaktus;
    if (r.jenis === "slime") g = kedip ? gbr.slimeA : gbr.slimeB;
    if (r.jenis === "lalat") g = kedip ? gbr.lalatA : gbr.lalatB;
    ctx.drawImage(g, r.x, r.y, r.lebar, r.tinggi);
  }
  for (const k of koin) ctx.drawImage(gbr.koin, k.x, k.y, k.lebar, k.tinggi);

  let g = Math.floor(Date.now() / 100) % 2 ? gbr.lariA : gbr.lariB;
  if (!kiko.diTanah) g = gbr.lompat;
  if (kiko.nunduk) g = gbr.nunduk;
  if (status === "selesai") g = gbr.sakit;
  if (status === "mulai") g = gbr.lariA;
  ctx.drawImage(g, kiko.x, kiko.y, kiko.lebar, kiko.tinggi);

  ctx.lineWidth = 6; ctx.strokeStyle = "#0d3b8c"; ctx.fillStyle = "white"; ctx.font = "bold 30px sans-serif";
  ctx.textAlign = "left";
  ctx.strokeText("SKOR " + skorTotal(), 20, 44); ctx.fillText("SKOR " + skorTotal(), 20, 44);
  ctx.drawImage(gbr.hudKoin, 20, 56, 40, 40);
  ctx.strokeText("x " + jumlahKoin, 66, 88); ctx.fillText("x " + jumlahKoin, 66, 88);
  ctx.textAlign = "right";
  ctx.strokeText("REKOR " + rekor, 940, 44); ctx.fillText("REKOR " + rekor, 940, 44);
  ctx.font = "bold 20px sans-serif";
  ctx.strokeText("Kecepatan " + laju.toFixed(1), 940, 80); ctx.fillText("Kecepatan " + laju.toFixed(1), 940, 80);

  if (status === "mulai") pesan("KIKO LARI TERUS", "ENTER = mulai | SPASI = lompat | ↓ = nunduk");
  if (status === "selesai") pesan("GAME OVER! Skor " + skorTotal(), "ENTER = coba lagi | Rekor " + rekor);
}

function pesan(judul, sub) {
  ctx.fillStyle = "#0d3b8cdd"; ctx.fillRect(140, 150, 680, 140);
  ctx.textAlign = "center"; ctx.fillStyle = "#ffb531"; ctx.font = "bold 44px sans-serif";
  ctx.fillText(judul, 480, 212);
  ctx.fillStyle = "white"; ctx.font = "bold 22px sans-serif"; ctx.fillText(sub, 480, 256);
}

function gameLoop() { update(); draw(); requestAnimationFrame(gameLoop); }
gameLoop();
