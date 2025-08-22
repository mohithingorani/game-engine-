
class Grid {
  constructor(canvas, iterator, transparency) {
    this.canvas = canvas;
    this.iterator = iterator;
    this.transparency = transparency;
  }
  draw(ctx) {
    
    // Use a local variable for the loops
    let currentX = 0;
    for (let i = 0; i < this.canvas.width / this.iterator; i++) {
      ctx.beginPath();
      ctx.moveTo(currentX, 0);
      ctx.lineTo(currentX, this.canvas.height);
      ctx.lineWidth = 1;
      ctx.strokeStyle = `rgba(255, 255, 255, ${this.transparency})`;
      ctx.stroke();
      currentX += this.iterator;
    }

    // Use a local variable for the loops
    let currentY = 0;
    for (let i = 0; i < this.canvas.height / this.iterator; i++) {
      ctx.beginPath();
      ctx.moveTo(0, currentY);
      ctx.lineTo(this.canvas.width, currentY);
      ctx.strokeStyle = `rgba(255, 255, 255, ${this.transparency})`;
      ctx.stroke();
      currentY += this.iterator;
    }
  }
}


export default Grid;