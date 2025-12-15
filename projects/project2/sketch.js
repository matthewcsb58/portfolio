let baseColor;
let redColor;
let faceColor;
let eyeW, eyeH, pupilSize;
let mouthW, mouthH;
let message;

function setup() {
  createCanvas(400, 400);
  colorMode(RGB);
  angleMode(DEGREES);
  baseColor = color(255, 220, 179); // skin tone
  redColor = color(255, 0, 0);      // pure red
  generateRandomFace(); // initial face
}

function draw() {
  background(255);
  strokeWeight(0);

  // background sky
  fill(141, 215, 247);
  quad(0, 0, 400, 0, 400, 250, 0, 250);

  // bg trees
  fill(0, 113, 75);
  triangle(0, 50, 150, 250, -100, 250);
  triangle(50, 250, 220, 40, 350, 250);
  triangle(250, 250, 350, 20, 700, 350);

  // mountain top
  fill(255);
  triangle(350, 20, 400, 70, 315, 100);
  triangle(220, 40, 250, 80, 190, 70);

  // pants
  fill(116, 67, 49);
  quad(130, 330, 120, 250, 280, 250, 270, 330);

  // shoes
  fill(0);
  quad(125, 330, 275, 330, 275, 335, 125, 335);

  // red shirt
  fill(215, 33, 65);
  ellipse(200, 260, 210, 130);

  // face
  fill(faceColor);
  ellipse(200, 200, 180, 130);

  // gloves
  fill(248, 221, 1);
  ellipse(100, 270, 35, 35);
  ellipse(300, 270, 35, 35);
  ellipse(115, 270, 15, 15);
  ellipse(285, 270, 15, 15);

  // shirt details
  fill(0);
  ellipse(195, 300, 5, 5);
  ellipse(195, 317, 5, 5);
  ellipse(195, 287, 5, 5);
  quad(200, 265, 202, 265, 202, 335, 202, 335);

  // hat blue
  fill(71, 176, 184);
  bezier(110, 190, 140, 110, 240, 105, 290, 180);

  // hat yellow
  fill(248, 221, 1);
  quad(110, 190, 290, 180, 290, 173, 110, 182);
  ellipse(180, 125, 15, 15);
  ellipse(190, 125, 15, 15);
  ellipse(200, 122, 15, 15);
  ellipse(200, 128, 15, 15);

  // eyes
  push();
  translate(135, -70);
  rotate(30);
  fill(255);
  ellipse(182, 220, eyeW, eyeH);
  pop();

  fill(0);
  ellipse(190, 210, pupilSize, pupilSize);

  push();
  translate(-48, 112);
  rotate(-30);
  fill(255);
  ellipse(182, 220, eyeW, eyeH);
  pop();

  fill(0);
  ellipse(210, 210, pupilSize, pupilSize);

  // eyebrows
  fill(0);
  quad(185, 180, 195, 175, 195, 180, 185, 185);
  quad(205, 175, 215, 180, 215, 185, 205, 180);

  // double chin
  noFill();
  stroke(0);
  strokeWeight(1);
  bezier(140, 235, 185, 270, 215, 270, 260, 235);

  // mouth
  fill(0);
  quad(195, 240, 195 + mouthW / 2, 238, 195 + mouthW / 2 - 5, 240 + mouthH, 200, 240 + mouthH);
  triangle(195, 240, 200, 240 + mouthH, 190, 240 + mouthH / 2);

  // speech bubble
  fill(255);
  ellipse(130, 95, 200, 50);
  ellipse(120, 120, 40, 20);
  ellipse(135, 135, 20, 20);

  // text
  fill(0);
  textSize(14);
  text(message, 50, 100);
}

function mouseMoved() {
  generateRandomFace();
  redraw();
}

function generateRandomFace() {
  // Random face color
  faceColor = lerpColor(baseColor, redColor, random(0, 1));

  // Random eye and pupil sizes
  eyeW = random(20, 70);
  eyeH = random(25, 60);
  pupilSize = random(2, 14);

  // Random mouth size
  mouthW = random(40, 90);
  mouthH = random(15, 35);

  // Random message
  let r = random();
  if (r > 0.9) {
    message = "I SAID DON'T TOUCH ME!!";
  } else if (r > 0.5) {
    message = "dude, seriously stop...";
  } else {
    message = "Dont touch me...";
  }
}