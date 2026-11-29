// ===== PONG ARENA (Game Loop & Controls) =====
const canvas = document.getElementById("layar");
const ctx = canvas.getContext("2d");

// 1) DATA GAME
const SKOR_MENANG = 5;
const LAJU_PEDAL = 7;
const pemain1 = { x: 30,  y: 220, lebar: 16, tinggi: 100, skor: 0, warna: "#ffb531" };
const pemain2 = { x: 914, y: 220, lebar: 16, tinggi: 100, skor: 0, warna: "#4fc3f7" };
const bola = { x: 480, y: 270, r: 12, vx: 5, vy: 3 };
let status = "mulai";      // "mulai" | "main" | "jeda" | "selesai"
let pemenang = "";

const suaraPantul = new Audio("assets/sfx_bump.ogg");
const suaraSkor   = new Audio("assets/sfx_coin.ogg");
const suaraMenang = new Audio("assets/sfx_magic.ogg");

// 2) CONTROLS: keyboard
const tombol = {};
document.addEventListener("keydown", function (e) {
  tombol[e.code] = true;
  if (e.code === "Space") {
    if (status === "mulai" || status === "selesai") mulaiBaru();
    else if (status === "main") status = "jeda";
    else if (status === "jeda") status = "main";
  }
});
document.addEventListener("keyup", function (e) { tombol[e.code] = false; });

function mulaiBaru() {
  pemain1.skor = 0;
  pemain2.skor = 0;
  resetBola(1);
  status = "main";
}

function resetBola(arah) {
  bola.x = canvas.width / 2;
  bola.y = canvas.height / 2;
  bola.vx = 5 * arah;
  bola.vy = Math.random() * 6 - 3;
}

// 3) UPDATE: hitung gerakan setiap frame
function update() {
  if (status !== "main") return;

  // gerakkan pedal
  if (tombol["KeyW"])      pemain1.y -= LAJU_PEDAL;
  if (tombol["KeyS"])      pemain1.y += LAJU_PEDAL;
  if (tombol["ArrowUp"])   pemain2.y -= LAJU_PEDAL;
  if (tombol["ArrowDown"]) pemain2.y += LAJU_PEDAL;
  pemain1.y = Math.max(0, Math.min(canvas.height - pemain1.tinggi, pemain1.y));
  pemain2.y = Math.max(0, Math.min(canvas.height - pemain2.tinggi, pemain2.y));

  // gerakkan bola
  bola.x += bola.vx;
  bola.y += bola.vy;

  // pantul dinding atas & bawah
  if (bola.y - bola.r < 0 || bola.y + bola.r > canvas.height) {
    bola.vy = -bola.vy;
  }

  // pantul pedal
  if (bola.vx < 0 && kenaPedal(pemain1)) pantul(pemain1);
  if (bola.vx > 0 && kenaPedal(pemain2)) pantul(pemain2);

  // bola keluar = skor
  if (bola.x < 0)            { pemain2.skor++; cetakSkor(-1); }
  if (bola.x > canvas.width) { pemain1.skor++; cetakSkor(1); }
}

function kenaPedal(p) {
  return bola.x - bola.r < p.x + p.lebar &&
         bola.x + bola.r > p.x &&
         bola.y > p.y && bola.y < p.y + p.tinggi;
}

function pantul(p) {
  bola.vx = -bola.vx * 1.05;                         // makin cepat
  if (Math.abs(bola.vx) > 14) bola.vx = Math.sign(bola.vx) * 14;
  const tengah = p.y + p.tinggi / 2;
  bola.vy = (bola.y - tengah) * 0.15;                // sudut pantul
  suaraPantul.currentTime = 0;
  suaraPantul.play();
}

function cetakSkor(arah) {
  suaraSkor.play();
  if (pemain1.skor === SKOR_MENANG || pemain2.skor === SKOR_MENANG) {
    pemenang = pemain1.skor === SKOR_MENANG ? "PEMAIN 1" : "PEMAIN 2";
    status = "selesai";
    suaraMenang.play();
  } else {
    resetBola(arah);
  }
}

// 4) DRAW: gambar ulang seluruh layar setiap frame
function draw() {
  ctx.fillStyle = "#1863bd";                         // lapangan
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff55";                       // garis tengah
  for (let y = 10; y < canvas.height; y += 40) ctx.fillRect(476, y, 8, 22);

  gambarPedal(pemain1);
  gambarPedal(pemain2);

  ctx.fillStyle = "white";                           // bola
  ctx.beginPath();
  ctx.arc(bola.x, bola.y, bola.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = "bold 64px sans-serif";                 // skor
  ctx.textAlign = "center";
  ctx.fillStyle = pemain1.warna; ctx.fillText(pemain1.skor, 380, 80);
  ctx.fillStyle = pemain2.warna; ctx.fillText(pemain2.skor, 580, 80);

  if (status === "mulai")   pesan("Tekan SPASI untuk mulai");
  if (status === "jeda")    pesan("JEDA - tekan SPASI");
  if (status === "selesai") pesan(pemenang + " MENANG! (SPASI = main lagi)");
}

function gambarPedal(p) {
  ctx.fillStyle = p.warna;
  ctx.beginPath();
  ctx.roundRect(p.x, p.y, p.lebar, p.tinggi, 8);
  ctx.fill();
}

function pesan(teks) {
  ctx.fillStyle = "#0b1f44cc";
  ctx.fillRect(130, 230, 700, 80);
  ctx.fillStyle = "white";
  ctx.font = "bold 30px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(teks, canvas.width / 2, 282);
}

// 5) GAME LOOP: update -> draw -> ulangi
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}
gameLoop();
