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

let rightHp = 100;
let leftHp = 100;

let showPopup = false;
class Bullet {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.speed = 40;
    this.width = 40;
    this.height = 10;
  }
  draw(ctx) {
    ctx.beginPath();
    ctx.rect(this.x, this.y - this.height / 2, this.width, this.height);
    ctx.fillStyle = "red";
    ctx.fill();
  }
  updateForLeft() {
    !showPopup&&(this.x += this.speed);
    if (
      Math.abs(this.x - posRight.x) <= 50 &&
      Math.abs(this.y - posRight.y) <= 50
    ) {
      
      rightHp-=1;
      gameCircles.popBulletForLeft();
      return;
    }
    if(rightHp<=0){
      showPopup = true;
      rightHp = 0;
      console.log("Right person lost");
    }
  }
  updateForRight() {
    !showPopup&&(this.x -= this.speed);
    if (
      Math.abs(this.x - posLeft.x) <= 50 &&
      Math.abs(this.y - posLeft.y) <= 50
    ) {
      
      leftHp-=1;
      gameCircles.popBulletForRight();
      return;
    }
    if(leftHp<=0){
      showPopup = true;
      leftHp = 0;
      console.log("Left person lost");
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

function drawHp(healthForLeft, healthForRight){
  ctx.fillStyle = "white"
  ctx.fillRect(canvas.width-600,100,400,200);
  ctx.font = "60px Arial";
  ctx.fillStyle = "black";
  ctx.fillText("Hp",canvas.width-500,150);

  ctx.fillText(`${healthForRight}%`,canvas.width-500,220);

  ctx.fillStyle = "white"
  ctx.fillRect(600,100,400,200);
  ctx.font = "60px Arial";
  ctx.fillStyle = "black";
  ctx.fillText("Hp",600,150);

  ctx.fillText(`${healthForLeft}%`,600,260);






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
    this.bulletListForLeft = [];
    this.bulletListForRight = [];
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
    this.bulletListForLeft.forEach((bullet) => bullet.draw(ctx));
    this.bulletListForRight.forEach((bullet) => bullet.draw(ctx));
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
  leftShoot() {
    const bullet = new Bullet(this.leftX + this.radius , this.leftY);
    this.bulletListForLeft.push(bullet);
  }
  rightShoot() {
    const bullet = new Bullet(this.rightX - this.radius - 20, this.rightY);
    this.bulletListForRight.push(bullet);
  }
  popBulletForLeft(){
    this.bulletListForLeft.shift();
  }
  popBulletForRight(){
    this.bulletListForRight.shift();
  }
  updateBullets() {
    posLeft.x = this.leftX;
    posLeft.y = this.leftY;

    posRight.x = this.rightX;
    posRight.y = this.rightY;
    // move bullets forward
    this.bulletListForLeft.forEach((bullet) => bullet.updateForLeft());
    this.bulletListForRight.forEach((bullet) => bullet.updateForRight());
    // remove bullets off-screen
    this.bulletListForLeft = this.bulletListForLeft.filter((b) => {
      const offScreen = b.x > this.canvas.width;
      const hittingBoundary =
        b.x >= canvas.width / 2 - 50 &&
        (!(b.y >= canvas.height/7 && b.y <= canvas.height *2/7) && !(b.y >= canvas.height*3/7 && b.y <= canvas.height *4/7) && !(b.y >= canvas.height*5/7 && b.y <= canvas.height *6/7));

      return !offScreen && !hittingBoundary;
    });
    this.bulletListForRight = this.bulletListForRight.filter((b) => {
      const offScreen = b.x <0;
      const hittingBoundary =
        b.x <= canvas.width / 2 + 50 &&
        (!(b.y >= canvas.height/7 && b.y <= canvas.height *2/7) && !(b.y >= canvas.height*3/7 && b.y <= canvas.height *4/7) && !(b.y >= canvas.height*5/7 && b.y <= canvas.height *6/7));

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
let lastShotTimeForLeft = 0; // Tracks the last time a bullet was fired
let lastShotTimeForRight = 0; // Tracks the last time a bullet was fired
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
  ctx.strokeStyle = "blue";
  ctx.lineWidth = 5;
  
  ctx.beginPath();
  ctx.moveTo(canvas.width / 2, 0);
  ctx.lineTo(canvas.width / 2, canvas.height / 7);
  ctx.stroke;

  ctx.moveTo(canvas.width / 2, canvas.height*2/7);
  ctx.lineTo(canvas.width / 2, canvas.height *3/ 7);
  ctx.stroke;


  
  ctx.moveTo(canvas.width / 2, canvas.height*4/7);
  ctx.lineTo(canvas.width / 2, canvas.height *5/7);
  ctx.stroke;

  ctx.moveTo(canvas.width / 2, canvas.height*6/7);
  ctx.lineTo(canvas.width / 2, canvas.height );
  ctx.stroke;


  ctx.stroke();
  ctx.beginPath();


  // console.log(posLeft)
  // console.log(posRight);
  if (keys["w"] && !showPopup) gameCircles.moveLeftUp();
  if (keys["s"] && !showPopup) gameCircles.moveLeftDown();
  if (keys["ArrowUp"] && !showPopup) gameCircles.moveRightUp();
  if (keys["ArrowDown"] && !showPopup) gameCircles.moveRightDown();
  const currentTime = Date.now();
  if (keys["d"] && currentTime - lastShotTimeForLeft > shotCooldown) {
    gameCircles.leftShoot();
    lastShotTimeForLeft = currentTime;
  }

  if (keys["ArrowLeft"] && currentTime - lastShotTimeForRight > shotCooldown) {
    gameCircles.rightShoot();
    lastShotTimeForRight = currentTime;
  }

  gameCircles.updateBullets();
  gameCircles.draw(ctx);
  drawPopup();
  drawHp(leftHp,rightHp);
}

animate();
