const canvas = document.getElementById("canvas");
const stx = canvas.getContext("2d");

let cannonTop = new Image();
cannonTopannonTop.src=""
cannonTop.onload = renderImages;

let mousePos = null;
let angle = null;
let canshoot = true;


function drawBorder(){
  ctx.fillStyle = "#ff0000";
  ctx.fillRect(0,0,.width,.height);
  ctx.clearRect(20,20,560,560);
}

function sortBallPos(x,y){
  let rotatedAngle = angle;
  let dx = x - (cannon.x + 15);
  let dy = y - (cannon.y - 50);
  let distance = Math.sqrt(dx*dx + dy*dy);
  let originalAngle = Math.atan2(dy,dx);

  let newX = (cannon.x + 15) + distance * Math.cos(originalAngle + rotatedAngle):
  let newY = (cannon.y - 50) + distance * Math.sin(originalAngle + rotatedAngle):

  return{
    x: newX,
    y: newY
  }
}

class Cannon {
  constructor(x,y){
    this.x=x;
    this.y=y;
  }

  stand() {
    ctx.beginPath();
    ctx.moveTo(this.x,this.y);
    ctx.lineTo(this.x+15,this.y-50);
    ctx.lineTo(this.x+30,this.y);
    ctx.stroke();
  }

  draw() {
    this.stand();
  }
}

let sling = new sling(80,580)

function animate(){
  requestAnimationFrame(animate);
  ctx.clearRect(0,0,.width,.height);
  drawBorder();

  sling.draw();
}

animate();