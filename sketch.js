let x = -150; // starting x-position of the motorcycle

function setup() {
  createCanvas(600, 400);
}

function draw() {
  background(173, 216, 230); // light blue

  // Title Text
  fill(0);
  textSize(32);
  textAlign(CENTER);
  text("Motorcycle Project", width / 2, 50);

  // Animate motorcycle
  x += 2; 
  if (x > width + 150) {
    x = -150; // loop animation
  }

  drawMotorcycle(x, 250);
}

// Function to draw a simple motorcycle
function drawMotorcycle(px, py) {
  stroke(0);
  fill(50);

  // Wheels
  fill(0);
  circle(px, py, 60);
  circle(px + 120, py, 60);

  // Body
  fill(80);
  rect(px + 40, py - 40, 80, 20);

  // Seat
  fill(120);
  rect(px + 60, py - 60, 40, 20);

  // Handlebar
  line(px + 120, py - 40, px + 140, py - 70);

  // Front fork
  line(px + 120, py - 20, px + 120, py - 40);

  // Back frame
  line(px + 40, py - 20, px, py);

  // Gas tank
  fill(200, 0, 0);
  ellipse(px + 80, py - 45, 40, 20);
}