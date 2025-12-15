let total = 278, shiny = 3, cols = 20, spacing = 25;

function setup() {
  createCanvas(600, 600);
  noStroke();
  frameRate(30);
}

function draw() {
  drawPokeballBackground();

  // Grid centering
  let rows = ceil(total / cols);
  let gridWidth = cols * spacing;
  let gridHeight = rows * spacing;
  let offsetX = (width - gridWidth) / 2 + spacing / 2;
  let offsetY = (height - gridHeight) / 2 + spacing / 2;

  // Faster flashing for non-shiny Pokémon
  let flashAlpha = 128 + 127 * sin(frameCount * 0.2); // increased speed

  for (let i = 0; i < total; i++) {
    let x = offsetX + (i % cols) * spacing;
    let y = offsetY + floor(i / cols) * spacing;

    if (i < shiny) {
      let glow = 128 + 127 * sin(frameCount * 0.1 + i);
      fill(255, 215, 0, glow); // gold shimmer
      ellipse(x, y, 16 + sin(frameCount * 0.1 + i) * 4);
    } else {
      fill(0, flashAlpha); // faster flashing black
      ellipse(x, y, 12);
    }
  }
}

function drawPokeballBackground() {
  fill(200, 0, 0);
  rect(0, 0, width, height / 2);
  fill(255);
  rect(0, height / 2, width, height / 2);
  fill(50);
  rect(0, height / 2 - 20, width, 40);
  fill(255);
  ellipse(width / 2, height / 2, 80);
  fill(50);
  ellipse(width / 2, height / 2, 40);
}