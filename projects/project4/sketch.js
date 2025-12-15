function setup() {
  createCanvas(400, 600);
  background(240);
  noLoop();
}

function draw() {
  drawBody();
  drawSweater();
  drawArms();       // arms 
  drawHead();
  drawGlasses();
  drawEyes();
  drawMuzzle();
  drawPaws();
}

// Base Background
function drawBody() {
  fill(240);
  rect(0, 0, width, height);
}

// Red Sweater
function drawSweater() {
  fill(200, 50, 50); // red
  rect(140, 260, 120, 160, 20); // torso
  fill(180, 40, 40);
  rect(160, 280, 30, 30, 5); // pocket
}

// Teddy Bear Arms
function drawArms() {
  fill(200, 50, 50); // same red as sweater
  noStroke();
  // Left arm
  rect(100, 270, 40, 100, 20);
  ellipse(120, 370, 40, 30); // left hand
  // Right arm
  rect(260, 270, 40, 100, 20);
  ellipse(280, 370, 40, 30); // right hand
}

// Teddy Bear Head
function drawHead() {
  fill(60); // dark fluffy color
  noStroke();
  ellipse(200, 180, 160, 160); // head
  ellipse(140, 130, 50, 50); // left ear
  ellipse(260, 130, 50, 50); // right ear
}

// Blue Glasses
function drawGlasses() {
  stroke(0);
  strokeWeight(2);
  fill(100, 180, 255); // blue lenses
  ellipse(170, 180, 40, 40); // left lens
  ellipse(230, 180, 40, 40); // right lens
  line(190, 180, 210, 180); // bridge
}

// Eyes
function drawEyes() {
  fill(0);
  noStroke();
  ellipse(170, 180, 10, 10);
  ellipse(230, 180, 10, 10);
}

// Muzzle
function drawMuzzle() {
  fill(40);
  ellipse(200, 210, 30, 20); // muzzle
  ellipse(195, 210, 5, 5); // left nostril
  ellipse(205, 210, 5, 5); // right nostril
  stroke(0);
  line(200, 215, 200, 225); // mouth
}

// Orange Cat Paws
function drawPaws() {
  fill(255, 140, 0); // orange
  ellipse(160, 440, 40, 30); // left paw
  ellipse(240, 440, 40, 30); // right paw

  // Toes
  ellipse(150, 440, 10, 10);
  ellipse(160, 445, 10, 10);
  ellipse(170, 440, 10, 10);
  ellipse(230, 440, 10, 10);
  ellipse(240, 445, 10, 10);
  ellipse(250, 440, 10, 10);
}