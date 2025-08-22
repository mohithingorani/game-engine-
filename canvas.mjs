import Grid from "./grid.mjs";

const canvas = document.querySelector("canvas");
console.log(canvas);
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d");

const grid = new Grid(canvas, 100, 0.2);

const keys = {}; // store pressed keys

window.addEventListener("keydown", (e) => {
  keys[e.key] = true;
});

window.addEventListener("keyup", (e) => {
  keys[e.key] = false;
});

let showPopup = false;
class Bullet {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = 20;
    this.width = 40;
    this.height = 10;
  }
  draw(ctx) {
    ctx.beginPath();
    ctx.rect(this.x, this.y - this.height / 2, this.width, this.height);
    ctx.fillStyle = "red";
    ctx.fill();
  }
  update() {
    !showPopup&&(this.x += this.speed);
    if (
      Math.abs(this.x - posRight.x) <= 50 &&
      Math.abs(this.y - posRight.y) <= 50
    ) {
      console.log("Player 1 Lost");
      showPopup = true;
    }
  }
}


function drawPopup() {
  if (!showPopup) return;

  ctx.fillStyle = "white";
  ctx.strokeStyle = "red";
  ctx.lineWidth = 4;
  ctx.font = "100px Arial";
  ctx.textAlign = "center";
  ctx.fillRect(canvas.width / 3, 400, canvas.width / 3, 800);
  ctx.fillStyle = "black";
  ctx.strokeRect(canvas.width / 3, 400, canvas.width / 3, 800);
  ctx.fillText("Player 1 won",canvas.width/2,800);


}

class GameCircles {
  constructor(canvas) {
    this.radius = 50;
    this.canvas = canvas;
    this.color = "green";
    this.leftX = 400;
    this.leftY = canvas.height / 2;
    this.rightY = canvas.height / 2;
    this.leftX = 400;
    this.rightX = this.canvas.width - this.leftX;
    this.dy = 25;
    this.bulletList = [];
  }
  draw(ctx) {
    //circle1
    ctx.beginPath();
    ctx.arc(this.leftX, this.leftY, this.radius, 0, 2 * Math.PI);
    ctx.fillStyle = this.color;
    ctx.fill();

    //circle2
    ctx.beginPath();
    ctx.arc(this.rightX, this.rightY, this.radius, 0, 2 * Math.PI);
    ctx.fillStyle = this.color;
    ctx.fill();
    this.bulletList.forEach((bullet) => bullet.draw(ctx));
  }

  moveLeftUp() {
    if (this.leftY > this.radius) this.leftY -= this.dy;
  }
  moveLeftDown() {
    if (this.leftY < this.canvas.height - this.radius) this.leftY += this.dy;
  }
  moveRightUp() {
    if (this.rightY > this.radius) this.rightY -= this.dy;
  }
  moveRightDown() {
    if (this.rightY < this.canvas.height - this.radius) this.rightY += this.dy;
  }
  shoot() {
    const bullet = new Bullet(this.leftX + this.radius + 20, this.leftY);
    this.bulletList.push(bullet);
  }
  updateBullets() {
    posLeft.x = this.leftX;
    posLeft.y = this.leftY;

    posRight.x = this.rightX;
    posRight.y = this.rightY;
    // move bullets forward
    this.bulletList.forEach((bullet) => bullet.update());
    // remove bullets off-screen
    this.bulletList = this.bulletList.filter((b) => {
      const offScreen = b.x > this.canvas.width;
      const hittingBoundary =
        b.x >= canvas.width / 2 - 50 &&
        !(b.y >= canvas.height / 2 - 100 && b.y <= canvas.height / 2 + 100);

      return !offScreen && !hittingBoundary;
    });
  }
}

const posLeft = {
  x: undefined,
  y: undefined,
};

const posRight = {
  x: undefined,
  y: undefined,
};

const gameCircles = new GameCircles(canvas);
let lastShotTime = 0; // Tracks the last time a bullet was fired
const shotCooldown = 200; // Cooldown in milliseconds
function animate() {
  // updateCanvas();
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  //background
  ctx.beginPath();
  ctx.rect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "black";
  ctx.fill();

  grid.draw(ctx);

  //Middle Boundary
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height / 2 - 100);
  ctx.stroke;

  ctx.moveTo(canvas.width / 2, canvas.height / 2 + 100);
  ctx.lineTo(canvas.width / 2, canvas.height);
  ctx.strokeStyle = "blue";
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.beginPath();

  // console.log(posLeft)
  // console.log(posRight);
  if (keys["w"]) gameCircles.moveLeftUp();
  if (keys["s"]) gameCircles.moveLeftDown();
  if (keys["ArrowUp"]) gameCircles.moveRightUp();
  if (keys["ArrowDown"]) gameCircles.moveRightDown();
  const currentTime = Date.now();
  if (keys["d"] && currentTime - lastShotTime > shotCooldown) {
    gameCircles.shoot();
    lastShotTime = currentTime;
  }

  gameCircles.updateBullets();
  gameCircles.draw(ctx);
  drawPopup();
}

animate();
