let numRings = 6;
let ringRadius = 40;
let segments = 12;

function setup() {
  createCanvas(600, 600);
  noStroke();
  angleMode(DEGREES);
}

function draw() {
  background(0);
  let speed = map(mouseX, 0, width, 0, 10);
  
  for(let i = 0; i < numRings; i++) {
    for (let j = 0; j < numRings; j++) {
      let x = i * 100 + 50;
      let y = j * 100 + 50;
      drawRotatingSnake(x, y, ringRadius, segments, speed);
    }
  }
}

function drawRotatingSnake(cx, cy, r, segs, speed) {
  push();
  translate(cx, cy);
  rotate(frameCount * speed * 0.1);
  for (let i = 0; i < segs; i++) {
    let angle = i * (360 / segs);
    let col = i % 2 === 0 ? color(0) : color(255, 0, 0);
    fill(col);
    arc(0, 0, r * 2, r * 2, angle, angle + (360 / segs));
  }
  pop();
}