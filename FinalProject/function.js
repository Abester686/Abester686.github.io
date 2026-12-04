canvas setup from ica13
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");

// const width = (canvas.width = window.innerWidth);
// const height = (canvas.height = window.innerHeight);

class Cannon {
  constructor(x,y){
    this.x=x;
    this.y=y;
  }
}

function drawBorder(){
  ctx.fillStyle = "#666666";
  ctx.fillRect(0,0,.width,.height);
  ctx.clearRect(20,20,560,560);
}

function animate(){
  requestAnimationFrame(animate);
  ctx.clearRect(0,0,.width,.height);
  drawBorder();
}

animate();