const canvas = document.querySelector("canvas");
console.log(canvas);
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d");
class Circle {
  constructor(x, y, radius) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.dx = 30;
    this.dy = 30;
  }
  draw(ctx) {
    ctx.beginPath();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "blue";
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2, false);
    ctx.stroke();
  }
  update(ctx) {
    if (this.x + this.radius > innerWidth || this.x - this.radius < 0) {
      this.dx = -this.dx;
    }
    if (this.y + this.radius > innerHeight || this.y - this.radius < 0) {
      this.dy = -this.dy;
    }

    this.x += this.dx;
    this.y += this.dy;
    ctx.stroke();
  }
}

const arr = [];
let i = 0;
const n = 5;
const interval = setInterval(() => {
    let x = Math.random() * innerWidth;
    let y = Math.random() * innerHeight;
    let radius = 300;
    
    arr.push(new Circle(x, y, radius));
    i++;
    console.log(i);
    
    if(i > n){
        clearInterval(interval);
        return;
    }
}, 2000);

// var circle = new Circle(x, y, radius);
function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, innerWidth, innerHeight)
//   n++;
  arr.forEach((circle) => {
    circle.draw(ctx);
    circle.update(ctx);
  });
}

animate();
