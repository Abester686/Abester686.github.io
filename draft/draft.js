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
    this.topX = x-20;
    this.topY = y-95;
  }

  stand() {
    ctx.beginPath();
    ctx.moveTo(this.x,this.y);
    ctx.lineTo(this.x+15,this.y-50);
    ctx.lineTo(this.x+30,this.y);
    ctx.stroke();
  }

  rotateTop() {
    if(mousePos){
      angle = Math.atan2(mousePos.y - (this.y-50), mousePos.x - (this.x+15));
      ctx.translate((this.x+15), (this.y-50);
      ctx.rotate(angle);
      ctx.translate(-(this.x+15), -(this.y-50));
    }
  }

  draw() {
    this.stand();
    ctx.save();
    this.rotateTop();
    ctx.drawImage(cannonTop,this.topX,this.topY,100,50);
  }
}

let cannon = new Cannon(80,580)

class CannonBall {
  constructor(angle, x, y){
    this.radius = 15;
    this.mass = this.radius;
    this.angle = angle;
    this.x = x;
    this.y = y;
    this.dx = Math.cos(angle) * 7;
    this.dy = Math.sin(angle) * 7;
    this.gravity = 0.05;
    this.elasticity = 0.008;
    this.friction = 0.08;
    this.timeDiff1 = null;
    this.timeDiff2 = new Date();
  }

  move() {
    if(this.y + this.radius < 500){
      this.dy += this.gravity;
    }

    this.dx = this.dx - (this.dx*this.friction);
    this.x += this.dx;
    this.y += this.dy;
  }

  draw() {
    ctx.fillStyle = "black";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

function animate(){
  requestAnimationFrame(animate);
  ctx.clearRect(0,0,.width,.height);
  drawBorder();

  sling.draw();
}

animate();