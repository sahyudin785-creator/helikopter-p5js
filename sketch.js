let posX = 400;
let posY = 250;
let angle = 0;
let scaleFactor = 1;
let flipX = 1;
let shearAngle = 0;

function setup() {
  createCanvas(800, 500);
  angleMode(DEGREES);
}

function draw() {
  background(15, 23, 42);

  // Grid tipis agar transformasi mudah diamati
  drawGrid();

  // 1. Translasi (geser objek dengan W, A, S, D)
  let speed = 4;
  if (keyIsDown(87)) posY -= speed; // W (atas)
  if (keyIsDown(83)) posY += speed; // S (bawah)
  if (keyIsDown(65)) posX -= speed; // A (kiri)
  if (keyIsDown(68)) posX += speed; // D (kanan)

  // Terapkan transformasi khusus pada objek helikopter
  push();
  translate(posX, posY);                   // Translasi (W, A, S, D)
  rotate(angle);                           // Rotasi (R)
  scale(flipX * scaleFactor, scaleFactor); // Pencerminan X (X) & Skala (+ / -)
  shearX(shearAngle);                      // Kemiringan / shearing (H)
  drawHelicopter();
  pop();

  // Informasi kontrol dan status transformasi
  drawHUD();
}

function keyPressed() {
  // 2. Rotasi (tombol R)
  if (key === "r" || key === "R") {
    angle = (angle + 15) % 360;
  }

  // 3. Skala / ukuran (tombol + dan -)
  if (key === "+" || key === "=") {
    scaleFactor = min(Number((scaleFactor + 0.1).toFixed(2)), 3.0);
  } else if (key === "-" || key === "_") {
    scaleFactor = max(Number((scaleFactor - 0.1).toFixed(2)), 0.3);
  }

  // 4. Refleksi horizontal (tombol X)
  if (key === "x" || key === "X") {
    flipX *= -1;
  }

  // 5. Kemiringan / shearing (tombol H)
  if (key === "h" || key === "H") {
    if (shearAngle === 0) {
      shearAngle = 20;
    } else if (shearAngle === 20) {
      shearAngle = -20;
    } else {
      shearAngle = 0;
    }
  }
}

function drawHelicopter() {
  rectMode(CENTER);
  stroke(15, 23, 42);
  strokeWeight(2);

  // Batang ekor / tail boom (persegi panjang)
  fill(22, 163, 74);
  rect(-56, -4, 62, 10, 3);

  // Sirip ekor vertikal atas & bawah (segitiga)
  fill(234, 179, 8);
  triangle(-76, -9, -62, -9, -86, -32);
  triangle(-76, 1, -66, 1, -84, 16);

  // Rotor ekor kecil (persegi panjang)
  fill(226, 232, 240);
  rect(-82, -22, 5, 22, 2);

  // Badan kabin helikopter (persegi panjang)
  fill(34, 197, 94);
  rect(-8, 0, 74, 38, 12);

  // Moncong depan (segitiga)
  fill(22, 163, 74);
  triangle(29, -19, 54, 0, 29, 19);

  // Kaca kokpit depan (segitiga)
  fill(56, 189, 248);
  triangle(10, -14, 38, -2, 10, -2);

  // Jendela samping kabin (persegi panjang)
  fill(186, 230, 253);
  rect(-14, -5, 16, 10, 2);

  // Tiang penyangga kaki pendaratan / skids (persegi panjang)
  fill(148, 163, 184);
  rect(-22, 23, 6, 10);
  rect(10, 23, 6, 10);

  // Kaki pendaratan / skids bawah (persegi panjang)
  fill(71, 85, 105);
  rect(-6, 29, 76, 5, 2);

  // Tiang rotor utama (persegi panjang)
  fill(100, 116, 139);
  rect(-8, -23, 7, 9);

  // Baling-baling rotor utama kiri & kanan (persegi panjang)
  fill(248, 250, 252);
  rect(-8, -29, 128, 5, 2);

  // Ujung baling-baling (segitiga kecil)
  fill(239, 68, 68);
  triangle(-72, -31.5, -82, -29, -72, -26.5);
  triangle(56, -31.5, 66, -29, 56, -26.5);
}

function drawGrid() {
  stroke(30, 41, 59);
  strokeWeight(1);
  for (let x = 0; x <= width; x += 50) {
    line(x, 0, x, height);
  }
  for (let y = 0; y <= height; y += 50) {
    line(0, y, width, y);
  }
}

function drawHUD() {
  fill(15, 23, 42, 210);
  noStroke();
  rectMode(CORNER);
  rect(10, 10, 780, 52, 6);

  fill(248, 250, 252);
  textSize(13);
  text(
    "Kontrol: [W/A/S/D] Geser  |  [R] Putar  |  [+ / -] Skala  |  [X] Cermin Horizontal  |  [H] Miring (Shear)",
    20,
    30
  );

  fill(148, 163, 184);
  textSize(12);
  text(
    `Posisi: (${int(posX)}, ${int(posY)})  |  Sudut: ${angle}°  |  Skala: ${scaleFactor}x  |  Cermin X: ${flipX === -1 ? "Ya" : "Tidak"}  |  Shear: ${shearAngle}°`,
    20,
    50
  );
}