// ===== HUJAN KOIN (Challenge: Collision System) =====
const canvas = document.getElementById("layar");
const ctx = canvas.getContext("2d");

function muatGambar(alamat) { const g = new Image(); g.src = alamat; return g; }
const gbr = {
  latar: muatGambar("assets/background_color_mushrooms.png"),
  rumput: muatGambar("assets/terrain_grass_block_top.png"),
  diam: muatGambar("assets/character_green_idle.png"),
  jalanA: muatGambar("assets/character_green_walk_a.png"),
  jalanB: muatGambar("assets/character_green_walk_b.png"),
  sakit: muatGambar("assets/character_green_hit.png"),
  koin: muatGambar("assets/coin_gold.png"),
  permata: muatGambar("assets/gem_blue.png"),
  bom: muatGambar("assets/bomb.png"),
  hati: muatGambar("assets/heart.png"),
  hudHati: muatGambar("assets/hud_heart.png"),
  hudKosong: muatGambar("assets/hud_heart_empty.png"),
  hudKoin: muatGambar("assets/hud_coin.png")
};
const suara = {
  koin: new Audio("assets/sfx_coin.ogg"), permata: new Audio("assets/sfx_gem.ogg"),
  bom: new Audio("assets/sfx_hurt.ogg"), hati: new Audio("assets/sfx_magic.ogg")
};
function bunyi(nama) { suara[nama].currentTime = 0; suara[nama].play(); }

// 1) DATA
const kiko = { x: 416, y: 360, lebar: 128, tinggi: 128,
               laju: 7, arah: 1, frame: 0, kebal: 0,
               hitbox: { kiri: 30, atas: 40, lebar: 68, tinggi: 76 } };
let benda = [];            // semua benda yang jatuh
let skor = 0, nyawa = 3, waktuMuncul = 0, status = "mulai", tampilHitbox = false;

// 2) JENIS BENDA: gambar, poin, kecepatan
const JENIS = {
  koin:    { gambar: "koin",    poin: 1 },
  permata: { gambar: "permata", poin: 5 },
  bom:     { gambar: "bom",     poin: 0 },
  hati:    { gambar: "hati",    poin: 0 }
};

const tombol = {};
document.addEventListener("keydown", function (e) {
  tombol[e.key] = true;
  if (e.key === "Enter" && status !== "main") mulai();
  if (e.key === "h" || e.key === "H") tampilHitbox = !tampilHitbox;
});
document.addEventListener("keyup", function (e) { tombol[e.key] = false; });

function mulai() {
  benda = []; skor = 0; nyawa = 3; kiko.x = 416; kiko.kebal = 0; status = "main";
}

// 3) MUNCULKAN BENDA baru secara acak
function munculkanBenda() {
  const acak = Math.random();
  let jenis = "koin";
  if (acak > 0.62) jenis = "bom";
  if (acak > 0.90) jenis = "permata";
  if (acak > 0.97) jenis = "hati";
  benda.push({ jenis: jenis, x: Math.random() * (canvas.width - 64), y: -64,
               lebar: 64, tinggi: 64, laju: 3 + Math.random() * 3 + skor / 40 });
}

// 4) INTI MATERI: CEK TABRAKAN dua kotak (AABB)
function tabrakan(a, b) {
  return a.x < b.x + b.lebar &&
         a.x + a.lebar > b.x &&
         a.y < b.y + b.tinggi &&
         a.y + a.tinggi > b.y;
}

// kotak tabrakan Kiko lebih kecil dari gambarnya
function kotakKiko() {
  return { x: kiko.x + kiko.hitbox.kiri, y: kiko.y + kiko.hitbox.atas,
           lebar: kiko.hitbox.lebar, tinggi: kiko.hitbox.tinggi };
}
function kotakBenda(b) {
  return { x: b.x + 12, y: b.y + 12, lebar: b.lebar - 24, tinggi: b.tinggi - 24 };
}

// 5) UPDATE
function update() {
  if (status !== "main") return;
  kiko.frame = 0;
  if (tombol["ArrowLeft"])  { kiko.x -= kiko.laju; kiko.arah = -1; kiko.frame = Date.now(); }
  if (tombol["ArrowRight"]) { kiko.x += kiko.laju; kiko.arah = 1;  kiko.frame = Date.now(); }
  kiko.x = Math.max(0, Math.min(canvas.width - kiko.lebar, kiko.x));
  if (kiko.kebal > 0) kiko.kebal--;

  waktuMuncul--;
  if (waktuMuncul <= 0) { munculkanBenda(); waktuMuncul = 40; }

  for (const b of benda) {
    b.y += b.laju;
    if (tabrakan(kotakKiko(), kotakBenda(b))) {
      kenaBenda(b);
      b.hapus = true;
    }
    if (b.y > canvas.height) b.hapus = true;
  }
  benda = benda.filter(function (b) { return !b.hapus; });
}

// 6) APA YANG TERJADI SAAT TABRAKAN
function kenaBenda(b) {
  if (b.jenis === "bom") {
    if (kiko.kebal > 0) return;
    nyawa--; kiko.kebal = 60; bunyi("bom");
    if (nyawa === 0) status = "selesai";
  } else if (b.jenis === "hati") {
    if (nyawa < 3) nyawa++;
    bunyi("hati");
  } else {
    skor += JENIS[b.jenis].poin;
    bunyi(b.jenis);
  }
}

// 7) DRAW
function draw() {
  for (let x = 0; x < canvas.width; x += 256) ctx.drawImage(gbr.latar, x, 0, 256, 540);
  for (let x = 0; x < canvas.width; x += 64) ctx.drawImage(gbr.rumput, x, 476, 64, 64);

  for (const b of benda) {
    ctx.drawImage(gbr[JENIS[b.jenis].gambar], b.x, b.y, b.lebar, b.tinggi);
    if (tampilHitbox) garisKotak(kotakBenda(b), b.jenis === "bom" ? "red" : "lime");
  }

  let g = gbr.diam;
  if (kiko.kebal > 0) g = gbr.sakit;
  else if (kiko.frame) g = Math.floor(Date.now() / 120) % 2 ? gbr.jalanA : gbr.jalanB;
  if (!(kiko.kebal > 0 && Math.floor(kiko.kebal / 5) % 2)) {
    ctx.save();
    if (kiko.arah === -1) { ctx.translate(kiko.x + kiko.lebar, kiko.y); ctx.scale(-1, 1); ctx.drawImage(g, 0, 0, kiko.lebar, kiko.tinggi); }
    else ctx.drawImage(g, kiko.x, kiko.y, kiko.lebar, kiko.tinggi);
    ctx.restore();
  }
  if (tampilHitbox) garisKotak(kotakKiko(), "yellow");

  // HUD: nyawa & skor
  for (let i = 0; i < 3; i++) ctx.drawImage(i < nyawa ? gbr.hudHati : gbr.hudKosong, 16 + i * 52, 12, 48, 48);
  ctx.drawImage(gbr.hudKoin, 800, 12, 48, 48);
  ctx.fillStyle = "white"; ctx.strokeStyle = "#0d3b8c"; ctx.lineWidth = 6;
  ctx.font = "bold 40px sans-serif"; ctx.textAlign = "left";
  ctx.strokeText(skor, 856, 50); ctx.fillText(skor, 856, 50);

  if (status === "mulai")   pesan("HUJAN KOIN!", "Tangkap koin & permata, hindari bom. ENTER = mulai");
  if (status === "selesai") pesan("GAME OVER - Skor " + skor, "Tekan ENTER untuk main lagi");
}

function garisKotak(k, warna) {
  ctx.strokeStyle = warna; ctx.lineWidth = 3; ctx.strokeRect(k.x, k.y, k.lebar, k.tinggi);
}
function pesan(judul, sub) {
  ctx.fillStyle = "#0d3b8cdd"; ctx.fillRect(120, 180, 720, 160);
  ctx.textAlign = "center"; ctx.fillStyle = "#ffb531"; ctx.font = "bold 48px sans-serif";
  ctx.fillText(judul, 480, 250);
  ctx.fillStyle = "white"; ctx.font = "bold 22px sans-serif"; ctx.fillText(sub, 480, 300);
}

function gameLoop() { update(); draw(); requestAnimationFrame(gameLoop); }
gameLoop();
