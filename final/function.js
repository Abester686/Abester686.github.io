// Draft.js
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let cannonTop = new Image();
cannonTop.src = "https://ia801504.us.archive.org/32/items/cannon_202104/cannon.png";

cannonTop.onload = renderImages;

let mousePos = null;
let angle = null;
let canshoot = true;

let collectedDigits = [];
const digits = document.querySelectorAll(".digit");

function drawBorder(){
  ctx.fillStyle = "#5d131b";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.clearRect(20,20,canvas.width - 40,canvas.height - 40);
}

function sortBallPos(x,y){
  let rotatedAngle = angle;
  let dx = x - (cannon.x + 15);
  let dy = y - (cannon.y - 50);
  let distance = Math.sqrt(dx*dx + dy*dy);
  let originalAngle = Math.atan2(dy,dx);

  let newX = (cannon.x + 15) + distance * Math.cos(originalAngle + rotatedAngle);
  let newY = (cannon.y - 50) + distance * Math.sin(originalAngle + rotatedAngle);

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
      ctx.translate((this.x+15), (this.y-50));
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

let cannon = new Cannon(80,canvas.height - 20);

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
    this.elasticity = 0.5;
    this.friction = 0.005;
    this.timeDiff1 = null;
    this.timeDiff2 = new Date();
    this.collected = false;
  }

  move() {
    if(this.y + this.radius < canvas.height -20){
      this.dy += this.gravity;
    }

    this.dx = this.dx - (this.dx*this.friction);
    this.x += this.dx;
    this.y += this.dy;
  }

  draw() {
    ctx.fillStyle = "#12213c";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

let cannonBalls = [];


class Bucket {
  constructor(x, y, width, height, digit) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.digit = digit;
  }

  draw() {
    ctx.save();
    ctx.strokeStyle = "#5d131b";
    ctx.lineWidth = 4;
    ctx.beginPath ();
    ctx.moveTo(this.x, this.y);

    ctx.lineTo(this.x + 5,this.y + this.height);
    ctx.lineTo(this.x + this.width - 5, this.y + this.height);
    ctx.lineTo(this.x + this.width, this.y);
    ctx.stroke();

    ctx.fillText(
      this.digit,
      this.x + this.width / 2,
      this.y + this.height / 2
    );
    ctx.restore();
  }
}

let buckets = [];

let bucketX = 200;
for(let i = 0; i < 10; i++){
  let width = 100 - (i * 4);
  let height = 70 - (i * 3);
  buckets.push(
    new Bucket(
    bucketX, 
    canvas.height - 20 - height, 
    width, 
    height, 
    i
  )
);
  bucketX += width + 10;

}




 /// fix why ball stops shortly
 // left wall and celling good
 // right wall and floor not goood
function ballHitWall(ball){
  if(ball.x + ball.radius > canvas.width - 20 || 
    ball.x - ball.radius < 20 ||
    ball.y + ball.radius > canvas.height - 20 ||
    ball.y - ball.radius < 20) {
      if(ball.timeDiff1){
        ball.timeDiff1 = new Date() - ball.timeDiff1;
        // ball.timeDiff2 < 200 ??? 
      }
      //if(ball)
    ball.dy = (ball.dy * ball.elasticity);

    if (ball.x + ball.radius > canvas.width - 20){
      ball.x = canvas.width - 20 - ball.radius;
      ball.dx *= -1;
    }else if(ball.x - ball.radius < 20){
      ball.x = 20 + ball.radius;
      ball.dx *= -1;
    }else if(ball.y + ball.radius > canvas.height - 20){
      ball.y = canvas.height - 20 - ball.radius;
      ball.dy *= -1;
    }else if(ball.y - ball.radius < 20){
      ball.y = 20 + ball.radius;
      ball.dy *= -1;
    }
      ball.timeDiff1 = new Date();

    }
}

function ballHitBucket(ball, bucket) {
  if(
    ball.x - ball.radius > bucket.x &&
    ball.x + ball.radius < bucket.x + bucket.width &&
    ball.y - ball.radius >= bucket.y &&
    ball.y + ball.radius <= bucket.y + bucket.height &&
    ball.dy > 0
  ){
    return true;
  }
  return false;
}

function ballHitBWall (ball, bucket){
 

  if (
    ball.y + ball.radius > bucket.y &&
    ball.y - ball.radius < bucket.y + bucket.height
  ) {
    if(
      ball.x + ball.radius >= bucket.x &&
      ball.x < bucket.x &&
      ball.dx > 0
    ){
      ball.x = bucket.x - ball.radius;
      ball.dx *= -ball.elasticity;
    }
    else if(
      ball.x - ball.radius <= bucket.x + bucket.width &&
      ball.x > bucket.x + bucket.width &&
      ball.dx < 0
    ){
      ball.x = bucket.x + bucket.width + ball.radius;
      ball.dx *= -ball.elasticity;
    }
  }
}

function ballHitBall(ball1, ball2){
  let collision = false;
  let dx = ball1.x - ball2.x;
  let dy = ball1.y - ball2.y;
  let distance = (dx * dx + dy * dy);
  if(distance <= (ball1.radius + ball2.radius)*(ball1.radius + ball2.radius)){
    collision = true;
  }
  return collision;
}

function collideBalls(ball1, ball2){
  let dx = ball2.x - ball1.x;
  let dy = ball2.y - ball1.y;
  let distance = Math.sqrt(dx * dx + dy * dy);
  let vCollisionNorm = {x: dx / distance, y:dy/distance};
  let vRelativeVelocity = {x: ball1.dx - ball2.dx, y: ball1.dy - ball2.dy};
  let speed = vRelativeVelocity.x * vCollisionNorm.x + vRelativeVelocity.y * vCollisionNorm.y;

  if(speed < 0) return;
  let impulse = 2 * speed / (ball1.mass + ball2.mass);

  ball1.dx -= (impulse * ball2.mass * vCollisionNorm.x);
  ball1.dy -= (impulse * ball2.mass * vCollisionNorm.y);
  ball2.dx += (impulse * ball1.mass * vCollisionNorm.x);
  ball2.dy += (impulse * ball1.mass * vCollisionNorm.y);

  ball1.dy = (ball1.dy * ball1.elasticity);
  ball2.dy = (ball2.dy * ball2.elasticity);
}

function collide(index){
  let ball = cannonBalls[index];
  for(let j = index + 1; j < cannonBalls.length; j++){
    let testBall = cannonBalls[j];
    if(ballHitBall(ball, testBall)){
      collideBalls(ball,testBall);
    }
  }
}

 




function animate(){
  requestAnimationFrame(animate);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  drawBorder();
  cannon.draw();
  ctx.restore();

  buckets.forEach(bucket => { 
    bucket.draw();
  });

  cannonBalls.forEach((ball, index) => {
    ball.move();

    buckets.forEach(bucket => {
      ballHitBWall(ball, bucket);

      if (ballHitBucket(ball, bucket) &&
      !ball.collected &&
      collectedDigits.length < 10
    ){
      collectedDigits.push(bucket.digit);
      ball.collected = true;
      updatePhoneNum();
    }
    });

    ballHitWall(ball);
    collide(index);
    ball.draw();
  });

}








let imgCount = 1;
function renderImages(){
  if (--imgCount>0){
    return;
  }
  animate();
}

canvas.addEventListener("mousemove", e => {
  mousePos = {
    x: e.clientX - canvas.offsetLeft, y: e.clientY - canvas.offsetTop
  }
});

canvas.addEventListener("click", e => {
  if(angle < -2 || angle > 0.5) return;
  if(!canshoot) return;
  canshoot = false;
  let ballPos = sortBallPos(cannon.topX + 100, cannon.topY + 30);
  cannonBalls.push(
    new CannonBall(angle, ballPos.x, ballPos.y)
  );


  setTimeout(() => {
    canshoot = true;
  }, 5)

  function removecannonBall() {
    if (cannonBalls.length > 0) {
      cannonBalls.shift();
    }
  }

  setTimeout(removecannonBall, 10000)
});

function updatePhoneNum() {
  for(let i = 0; i < digits.length; i++){
    if(i < collectedDigits.length){
    digits[i].textContent = collectedDigits[i];
    }
    else{
      digits[i].textContent = "_";
    }
  }

  document.getElementById("progress").textContent = 
  collectedDigits.length + " / 10 digits collected";

  document.getElementById("submit-button").disabled =
  collectedDigits.length !== 10;
};

document.getElementById("undo-button")
  .addEventListener("click", () => {
    console.log("Undo clicked");
    collectedDigits.pop();
    updatePhoneNum();
  });

document.getElementById("reset-button")
  .addEventListener("click", () => {
    console.log("Start Over clicked")
    collectedDigits.length = 0;
    cannonBalls.length = 0;
    updatePhoneNum();

     document.getElementById("game-message").textContent = 
       "Adjust your aim and shoot the ball"
  });

document.getElementById("submit-button")
  .addEventListener("click", () => {
    console.log("Submit clicked")
    if(collectedDigits.length !== 10) return;
    let phoneNum = collectedDigits.join("");
    document.getElementById("game-message").textContent =
      "Successfully submitted: " + phoneNum;
     console.log(phoneNum);

  });