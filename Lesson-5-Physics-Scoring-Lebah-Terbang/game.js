// ===== LEBAH TERBANG (Advance Physics & Scoring) =====
const canvas = document.getElementById("layar");
const ctx = canvas.getContext("2d");

function muatGambar(alamat) { const g = new Image(); g.src = alamat; return g; }
const gbr = {
  latar: muatGambar("assets/background_color_trees.png"),
  rumput: muatGambar("assets/terrain_grass_block_top.png"),
  lebahA: muatGambar("assets/bee_a.png"),
  lebahB: muatGambar("assets/bee_b.png"),
  lebahJatuh: muatGambar("assets/bee_rest.png"),
  balok: muatGambar("assets/block_planks.png"),
  ujung: muatGambar("assets/block_green.png"),
  koin: muatGambar("assets/coin_gold.png"),
  bintang: muatGambar("assets/star.png")
};
const suara = {
  kepak: new Audio("assets/sfx_jump.ogg"), skor: new Audio("assets/sfx_coin.ogg"),
  tabrak: new Audio("assets/sfx_hurt.ogg"), rekor: new Audio("assets/sfx_magic.ogg")
};
function bunyi(n) { suara[n].currentTime = 0; suara[n].play(); }

// 1) KONSTANTA FISIKA
const GRAVITASI = 0.45;      // tarikan ke bawah setiap frame
const DORONGAN  = -8.5;      // kecepatan ke atas saat kepak
const JATUH_MAX = 10;        // batas kecepatan jatuh
const LAJU_TIANG = 3;
const CELAH = 170;           // jarak lubang antar tiang
const TANAH = 476;

// 2) DATA LEBAH: posisi + KECEPATAN (vy)
const lebah = { x: 200, y: 220, lebar: 64, tinggi: 64, vy: 0 };
let tiang = [];
let skor = 0;
let rekor = Number(localStorage.getItem("rekorLebah")) || 0;
let status = "mulai";
let jarakTiang = 0, geserTanah = 0;

// 3) CONTROLS: kepak = beri kecepatan ke atas
function kepak() {
  if (status === "mulai") status = "main";
  if (status === "selesai") { mulaiLagi(); return; }
  lebah.vy = DORONGAN;
  bunyi("kepak");
}
document.addEventListener("keydown", function (e) {
  if (e.code === "Space") { e.preventDefault(); kepak(); }
});
canvas.addEventListener("mousedown", kepak);

function mulaiLagi() {
  lebah.y = 220; lebah.vy = 0; tiang = []; skor = 0; jarakTiang = 0; status = "mulai";
}

function buatTiang() {
  const atasCelah = 70 + Math.random() * (TANAH - CELAH - 140);
  tiang.push({ x: canvas.width, atas: atasCelah, lebar: 64, lewat: false, koin: Math.random() < 0.5 });
}

// 4) UPDATE FISIKA: gravitasi -> kecepatan -> posisi
function update() {
  if (status === "mulai") { lebah.y = 220 + Math.sin(Date.now() / 200) * 10; return; }
  if (status !== "main") return;

  lebah.vy = lebah.vy + GRAVITASI;                 // gravitasi menambah kecepatan
  if (lebah.vy > JATUH_MAX) lebah.vy = JATUH_MAX;  // batas jatuh
  lebah.y = lebah.y + lebah.vy;                    // kecepatan mengubah posisi

  if (lebah.y < 0) { lebah.y = 0; lebah.vy = 0; }
  if (lebah.y + lebah.tinggi > TANAH) gameOver();  // jatuh ke tanah

  jarakTiang--;
  if (jarakTiang <= 0) { buatTiang(); jarakTiang = 100; }

  for (const t of tiang) {
    t.x -= LAJU_TIANG;
    const kotakLebah = { x: lebah.x + 8, y: lebah.y + 12, lebar: 48, tinggi: 40 };
    const kotakAtas  = { x: t.x, y: 0, lebar: t.lebar, tinggi: t.atas };
    const kotakBawah = { x: t.x, y: t.atas + CELAH, lebar: t.lebar,
                         tinggi: TANAH - t.atas - CELAH };
    if (tabrakan(kotakLebah, kotakAtas) || tabrakan(kotakLebah, kotakBawah)) gameOver();

    // 5) SCORING: +1 saat melewati tiang, +3 bonus koin
    if (!t.lewat && t.x + t.lebar < lebah.x) {
      t.lewat = true;
      skor += 1;
      if (t.koin) skor += 3;
      bunyi("skor");
    }
  }
  tiang = tiang.filter(function (t) { return t.x > -80; });
  geserTanah = (geserTanah + LAJU_TIANG) % 64;
}

function tabrakan(a, b) {
  return a.x < b.x + b.lebar &&
         a.x + a.lebar > b.x &&
         a.y < b.y + b.tinggi &&
         a.y + a.tinggi > b.y;
}

function gameOver() {
  if (status !== "main") return;
  status = "selesai";
  bunyi("tabrak");
  if (skor > rekor) {                               // REKOR disimpan di browser
    rekor = skor;
    localStorage.setItem("rekorLebah", rekor);
    bunyi("rekor");
  }
}

// 6) DRAW
function draw() {
  for (let x = 0; x < canvas.width; x += 256) ctx.drawImage(gbr.latar, x, 0, 256, 540);

  for (const t of tiang) {
    for (let y = t.atas - 64; y > -64; y -= 64) ctx.drawImage(gbr.balok, t.x, y, 64, 64);
    ctx.drawImage(gbr.ujung, t.x, t.atas - 64, 64, 64);
    ctx.drawImage(gbr.ujung, t.x, t.atas + CELAH, 64, 64);
    for (let y = t.atas + CELAH + 64; y < TANAH; y += 64) ctx.drawImage(gbr.balok, t.x, y, 64, 64);
    if (t.koin && !t.lewat) ctx.drawImage(gbr.koin, t.x, t.atas + CELAH / 2 - 32, 64, 64);
  }
  for (let x = -geserTanah; x < canvas.width; x += 64) ctx.drawImage(gbr.rumput, x, TANAH, 64, 64);

  // lebah miring sesuai kecepatan
  ctx.save();
  ctx.translate(lebah.x + 32, lebah.y + 32);
  ctx.rotate(Math.max(-0.4, Math.min(0.8, lebah.vy / 15)));
  let g = Math.floor(Date.now() / 80) % 2 ? gbr.lebahA : gbr.lebahB;
  if (status === "selesai") g = gbr.lebahJatuh;
  ctx.scale(-1, 1);                                  // gambar asli menghadap kiri
  ctx.drawImage(g, -32, -32, 64, 64);
  ctx.restore();

  ctx.textAlign = "center"; ctx.lineWidth = 8; ctx.strokeStyle = "#0d3b8c"; ctx.fillStyle = "white";
  ctx.font = "bold 64px sans-serif";
  ctx.strokeText(skor, 480, 80); ctx.fillText(skor, 480, 80);
  ctx.font = "bold 22px sans-serif"; ctx.textAlign = "right";
  ctx.strokeText("REKOR: " + rekor, 940, 36); ctx.fillText("REKOR: " + rekor, 940, 36);
  ctx.textAlign = "left"; ctx.lineWidth = 6;
  const v = "vy: " + lebah.vy.toFixed(1);
  ctx.strokeText(v, 20, 36); ctx.fillText(v, 20, 36);

  if (status === "mulai") pesan("LEBAH TERBANG", "Tekan SPASI atau klik untuk terbang");
  if (status === "selesai") pesan("Skor " + skor + "  |  Rekor " + rekor, "SPASI = main lagi");
}

function pesan(judul, sub) {
  ctx.fillStyle = "#0d3b8cdd"; ctx.fillRect(160, 300, 640, 130);
  ctx.textAlign = "center"; ctx.fillStyle = "#ffb531"; ctx.font = "bold 42px sans-serif";
  ctx.fillText(judul, 480, 358);
  ctx.fillStyle = "white"; ctx.font = "bold 22px sans-serif"; ctx.fillText(sub, 480, 400);
}

function gameLoop() { update(); draw(); requestAnimationFrame(gameLoop); }
gameLoop();
