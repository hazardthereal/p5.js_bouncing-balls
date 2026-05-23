let arrayofBalls = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(220);

  let frame = frameCount / 60;
  for (let ball of arrayofBalls) {
    ball.update(frame);
    ball.display();
  }
  for (let i = 0; i < arrayofBalls.length; i++) {
    for (let j = i + 1; j < arrayofBalls.length; j++) {
      checkCollision(arrayofBalls[i], arrayofBalls[j]);
    }
  }

}

function mousePressed() {
  let newBall = new Ball();

  for (let ball of arrayofBalls) {
    let d = dist(mouseX, mouseY, ball.x, ball.y);

    if (d < ball.size / 2) {
      let pushDistance = (newBall.size / 2 + ball.size / 2) / 2;
      let angle = atan2(ball.y - mouseY, ball.x - mouseX);

      ball.x += cos(angle) * pushDistance;
      ball.y += sin(angle) * pushDistance;

      newBall.x -= cos(angle) * pushDistance;
      newBall.y -= sin(angle) * pushDistance;
    }
  }
  arrayofBalls.push(newBall);

  for (let i = 0; i < arrayofBalls.length - 1; i++) {
    overlppingBalls(newBall, arrayofBalls[i]);
  }
}

function overlppingBalls(ball1, ball2) {
  let distance = dist(ball1.x, ball1.y, ball2.x, ball2.y);
  let minDistance = ((ball1.size + ball2.size) - 2) / 2;

  if (distance < minDistance) {
    let overlap = minDistance - distance;
    let angle = atan2(ball2.y - ball1.y, ball2.x - ball1.x);
    let pushDistance = overlap / 2;

    ball1.x += cos(angle) * pushDistance;
    ball1.y += sin(angle) * pushDistance;
    ball2.x -= cos(angle) * pushDistance;
    ball2.y -= sin(angle) * pushDistance;
  }
}

function checkCollision(ball1, ball2) {
  let distance = dist(ball1.x, ball1.y, ball2.x, ball2.y);
  let minDistance = (ball1.size + ball2.size) / 2;

  if (distance < minDistance) {
    let tempXSpeed = ball1.xSpeed;
    let tempYSpeed = ball1.ySpeed;

    ball1.xSpeed = ball2.xSpeed;
    ball1.ySpeed = ball2.ySpeed;

    ball2.xSpeed = tempXSpeed;
    ball2.ySpeed = tempYSpeed;
  }
}

class Ball {
  constructor() {
    this.x = mouseX;
    this.y = mouseY;
    this.xSpeed = this.randomFactor();
    this.ySpeed = this.randomFactor();
    this.size = random(30, 100);
    this.color = color(random(255), random(255), random(255));
  }
  
  // Generate a random speed factor for the ball
  randomFactor() {
    return random(0.3, 1.5);
  }

  update(frame) {
    this.x += this.xSpeed;
    this.y += this.ySpeed;

    if (this.x < 0 || this.x > width) {
      this.xSpeed *= -1;
    }
    if (this.y < 0 || this.y > height) {
      this.ySpeed *= -1;
    }
  }


  display() {
    fill(this.color);
    noStroke();
    ellipse(this.x, this.y, this.size);
  }
}