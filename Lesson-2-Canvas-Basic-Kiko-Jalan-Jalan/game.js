// ===== Kiko Jalan-Jalan (Canvas Basic) =====
// 1) SIAPKAN CANVAS: "kertas gambar" + "kuas" (ctx)
const canvas = document.getElementById("layar");
const ctx = canvas.getContext("2d");

// 2) MUAT GAMBAR (aset CC0 Kenney)
function muatGambar(alamat) {
  const gambar = new Image();
  gambar.src = alamat;
  return gambar;
}
const gbrBukit  = muatGambar("assets/background_color_hills.png");
const gbrAwan   = muatGambar("assets/background_clouds.png");
const gbrRumput = muatGambar("assets/terrain_grass_block_top.png");
const gbrSemak  = muatGambar("assets/bush.png");
const gbrJamur  = muatGambar("assets/mushroom_red.png");
const gbrDiam   = muatGambar("assets/character_green_idle.png");
const gbrJalanA = muatGambar("assets/character_green_walk_a.png");
const gbrJalanB = muatGambar("assets/character_green_walk_b.png");

// 3) DATA KARAKTER dalam sebuah object
const kiko = {
  x: 100,          // posisi kiri-kanan
  y: 360,          // posisi atas-bawah
  lebar: 128,
  tinggi: 128,
  kecepatan: 4,
  arah: 1,         // 1 = hadap kanan, -1 = hadap kiri
  jalan: false,
  frame: 0
};
let awanX = 0;

// 4) KEYBOARD: catat tombol yang sedang ditekan
const tombol = {};
document.addEventListener("keydown", function (e) { tombol[e.key] = true; });
document.addEventListener("keyup",   function (e) { tombol[e.key] = false; });

// 5) UPDATE: ubah posisi (belum menggambar)
function update() {
  let laju = kiko.kecepatan;
  if (tombol["Shift"]) laju = kiko.kecepatan * 2;   // lari

  kiko.jalan = false;
  if (tombol["ArrowRight"]) { kiko.x += laju; kiko.arah = 1;  kiko.jalan = true; }
  if (tombol["ArrowLeft"])  { kiko.x -= laju; kiko.arah = -1; kiko.jalan = true; }

  // batas layar: Kiko tidak boleh keluar canvas
  if (kiko.x < 0) kiko.x = 0;
  if (kiko.x > canvas.width - kiko.lebar) kiko.x = canvas.width - kiko.lebar;

  if (kiko.jalan) kiko.frame++;
  else kiko.frame = 0;

  awanX -= 0.5;                         // awan bergerak pelan
  if (awanX <= -256) awanX = 0;
}

// 6) GAMBAR LATAR: bentuk dasar + gambar
function gambarLatar() {
  ctx.fillStyle = "#bfe3ff";                       // langit
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#ffd93b";                       // matahari
  ctx.beginPath();
  ctx.arc(840, 90, 50, 0, Math.PI * 2);
  ctx.fill();

  for (let x = awanX; x < canvas.width; x += 256) {
    ctx.drawImage(gbrAwan, x, -40, 256, 256);      // awan
  }
  for (let x = 0; x < canvas.width; x += 300) {
    ctx.drawImage(gbrBukit, x, 176, 300, 300);     // bukit
  }
  for (let x = 0; x < canvas.width; x += 64) {
    ctx.drawImage(gbrRumput, x, 476, 64, 64);      // tanah berumput
  }
  ctx.drawImage(gbrSemak, 260, 412, 64, 64);
  ctx.drawImage(gbrJamur, 640, 412, 64, 64);
}

// 7) GAMBAR KIKO + animasi jalan (ganti 2 gambar)
function gambarKiko() {
  let gambar = gbrDiam;
  if (kiko.jalan) {
    if (Math.floor(kiko.frame / 8) % 2 === 0) gambar = gbrJalanA;
    else gambar = gbrJalanB;
  }
  ctx.save();
  if (kiko.arah === -1) {                          // balik gambar ke kiri
    ctx.translate(kiko.x + kiko.lebar, kiko.y);
    ctx.scale(-1, 1);
    ctx.drawImage(gambar, 0, 0, kiko.lebar, kiko.tinggi);
  } else {
    ctx.drawImage(gambar, kiko.x, kiko.y, kiko.lebar, kiko.tinggi);
  }
  ctx.restore();
}

// 8) GAMBAR TEKS info posisi
function gambarInfo() {
  ctx.fillStyle = "#0d3b8c";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText("x: " + Math.round(kiko.x) + "   y: " + kiko.y, 20, 40);
}

// 9) GAME LOOP: update -> gambar -> ulangi ±60x per detik
function loop() {
  update();
  gambarLatar();
  gambarKiko();
  gambarInfo();
  requestAnimationFrame(loop);
}
loop();
