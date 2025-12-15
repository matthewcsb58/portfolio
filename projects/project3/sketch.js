let candleHeight;
let maxHeight = 200;
let burnRate = 0.3;
let lightningTimer = 0;

function setup() {
  createCanvas(600, 400);
  candleHeight = maxHeight;
  rectMode(CENTER);
}

function draw() {
  // lightning flash
  if (lightningTimer > 0) {
    background(255);
    lightningTimer--;
  } else {
    background(20);
    if (random(1) < 0.01) {
      lightningTimer = int(random(2, 5)); 
    }
  }

  drawWindowScene();
  drawCandle();
}

function drawWindowScene() {
  // Window 
  stroke(100);
  fill(30);
  rect(300, 200, 280, 300);

  // Dead oak tree
  push();
  translate(300, 200);
  stroke(0);
  noFill();
  drawDetailedDeadOak();
  pop();

  // Rain 
  for (let i = 0; i < 40; i++) {
    let x = random(160, 440);
    let y = random(50, 350);
    stroke(180);
    line(x, y, x + random(-1, 1), y + 8);
  }

  // Window ledge
  fill(80);
  noStroke();
  rect(300, 350, 300, 20);
}

function drawDetailedDeadOak() {
  strokeWeight(6);
  line(0, 100, 0, 0); // Trunk

  strokeWeight(4);
  // Main branches
  line(0, 0, -40, -60);
  line(0, 0, 40, -50);
  line(-40, -60, -60, -100);
  line(40, -50, 60, -90);
  line(-60, -100, -70, -130);
  line(60, -90, 80, -120);
  line(-20, -30, -50, -50);
  line(20, -30, 50, -40);
  line(-50, -50, -65, -70);
  line(50, -40, 65, -60);
  line(-65, -70, -75, -90);
  line(65, -60, 75, -85);
  line(-10, -10, -30, -25);
  line(10, -10, 30, -20);
}

function drawCandle() {
  translate(300, 340); // Candle place

  // Candle reset
  if (candleHeight <= 0) {
    candleHeight = maxHeight;
  }

  // Candle body
  noStroke();
  fill(255, 230, 200);
  rect(0, -candleHeight / 2, 40, candleHeight);

  // Wick
  fill(50);
  rect(0, -candleHeight - 5, 4, 10);

  // Flickering flame
  let flicker = random(5, 15);
  fill(255, 150 + flicker, 0);
  ellipse(0, -candleHeight - 20, 20 + flicker / 2, 30 + flicker);

  // Burn down
  candleHeight -= burnRate;
}