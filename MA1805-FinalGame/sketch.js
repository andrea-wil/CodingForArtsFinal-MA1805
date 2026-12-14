//MA1805 Surveillance Base Prototype


//Global variables 
//Canvas
let canvasWidth = 900;
let canvasHeight = 600;


//PlayerCube
let playerX = 390;
let playerY = 310;
let playerSize = 35;
let playerSpeed = 6;


//Rooms walls 
let currentRoom = 0;
let doorTop = 250;
let doorBottom = 350;
let wallThick = 20;


//Colours 
let wallColour = [70, 70, 70];
let floorColour = [30, 30, 30];
let playerColour = [220, 220, 220];

//Below is global variables for room cameras
//Camera settings are stored separately so each room can have different camera positions, rotation speeds, detection ranges, and field of vision width

//Room 1 sensor
let sensorX = 450;
let sensorY = 55;
let sensorAngle = 0;
let sensorDirection = 1;
let sensorSpeed = 0.015;
let sensorState = "scanning"; 

//Room 2 CCTV
let camera1X = 450;
let camera1Y = 55;
let camera1Angle = 0;
let camera1Range = 500;
let camera1Width = 0.3;

let camera1Direction = 1;
let camera1Speed = 0.01;
let camera1MinAngle = -0.7
let camera1MaxAngle = 0.7;

//Room 3 CCTV
let camera2X = 450;
let camera2Y = 55;
let camera2Angle = 0;
let camera2Range = 500;
let camera2Width = 0.3;

let camera2Direction = 1;
let camera2Speed = 0.015;
let camera2MinAngle = -0.9;
let camera2MaxAngle = 0.9;


//Game over 
//Boolean variables used to control the game's different endings.
//Determines whether the player is eliminate, disabled the surveillance system or completed the objective by reaching the end

let gameOver = false

let surveillanceDisabled = false;

let gameWon = false;

let glitchSound;


//!!Setup!!
//Creates game window using canvas width and height already set in the global variables
//=========

async function setup() {
   createCanvas(canvasWidth, canvasHeight);

   glitchSound = await loadSound('assets/glitch.wav');
}

//Main draw loop, runs constantly while game is active
//below it draws the current room the player walks into, updates the cameras and player movement
//checks for collisions and handles transitioning between rooms
//checks if player won or lost

function draw() {

//check if game over to draw game over screen
if (gameOver){
   drawGameOver();
return;
}

if (gameWon) {
  drawShutdownScreen();
  return;
}
  
//draws the rooms background and walls
//gaps inside the walls acting as doorways, lets player move between rooms
  drawRoom();

  //draws the camera lights for each room
   drawRoom1Sensor();
   drawRoom2Camera();
   drawRoom3Camera();
  
  //======
  //ROOM OBSTACLES
  //======

  //Draws only the objects that belong to the current room
  //Only the objects for the room the is currently in are displayed
  function drawObstacles(){

    
    //Room 1 - Containment room
    if (currentRoom === 0){
      drawBed();
    }

    //Room 2 - Observation/Office room
    if(currentRoom === 1){
      drawDesks();
  }

   //Room 3 - Experiment room
    if (currentRoom === 2){
      drawTubes();
    }

  //Room 4 - Terminal 
      if (currentRoom === 3){
        drawTerminal();
    }
    }

  //===ROOM 1===//
  //Draws the bed and pillow in Room 1
  //This is the containment and examination room.

  function drawBed(){
    noStroke();
    //Bed Mattress
    fill(145, 145, 145);
    rect(340, 200, 160, 80);

    //Pillow
    fill(190, 190, 190);
    rect(350, 210, 45, 60);
  }

  //===ROOM 2===//
  //Draws desks and partitions in Room 2
  //The objects create obstacles for the player to move around and can block the camera's line of sight
  
  function drawDesks(){
  noStroke();
  //Desks
  fill(100, 75, 55);
  rect(230, 170, 130, 65);
  rect(530, 170, 130, 65);
  rect(380, 390, 130, 65);
  //Partitions
  fill(85, 85, 85);
//Desk 1
  rect(200, 140, 15, 130);
  rect(215, 140, 190, 15);
//Desk 2
  rect(675, 140, 15, 130);
  rect(500, 140, 175, 15);
//Desk 3
  rect(350, 360, 15, 125);
  rect(365, 470, 190, 15);
}

  //===ROOM 3===//
  //Draws the containment tubes in Room 3
  function drawTubes(){
    //Tube 1
    fill(65, 85, 85);
    stroke(120, 150, 150);
    strokeWeight(4);
    rect(180, 170, 110, 170, 35);
    //Subject 1
    noStroke();
    fill(100, 160, 130);
    ellipse(235, 255, 45, 100);

  //Tube 2
  fill(65, 85, 85);
    stroke(120, 150, 150);
    strokeWeight(4);
    rect(395, 170, 110, 170, 35);
  //Subject 2
    noStroke();
    fill(100, 160, 130);
    ellipse(450, 255, 45, 100);

    //Tube 3
    fill(65, 85, 85);
    stroke(120, 150, 150);
    strokeWeight(4);
    rect(610, 170, 110, 170, 35);
    //Subject 3
    noStroke();
    fill(100, 160, 130);
    ellipse(665, 255, 45, 100);
  }

    //===ROOM 4===//
  //Draws security terminal in Room 4
  //Displays surveillance system and its current status
  //Also tells player what button to press to shut it down
  
  function drawTerminal(){
  
    //Computer screen
    fill(15, 35, 30);
    rect(340, 190, 220, 85);

    //Screen title
fill(100, 200, 150);
textSize(16);
textAlign(CENTER);
text("SECURITY SYSTEM", 450, 220);

//Surveillance status
if (surveillanceDisabled) {
  fill(0, 255, 100);
  textSize(12);
  text("SURVEILLANCE OFFLINE", 450, 245);
} else {
  fill(255, 40, 40);
  textSize(12);
  text("SURVEILLANCE ACTIVE", 450, 245);
}

 // Keyboard
fill(100, 100, 100);
rect(390, 285, 120, 20);

// Interaction instruction
fill(180);
textSize(12);
textAlign(CENTER);
text("PRESS E TO SHUT DOWN", 450, 330);
  }

    //Reset drawing settings
    noStroke();
    strokeWeight(1);

  //draw room object
  drawObstacles();
  
  //move the player
  movePlayer();

  
  updateRoom1Sensor();

  checkRoom2Camera();

  checkRoom3Camera();

  //check doors for room transitions
  checkDoor();

   //draw the player
  fill(playerColour);
  noStroke();
  rect(playerX - playerSize/2, playerY - playerSize/2, playerSize, playerSize);

  //Room labels
  fill(200);
  textSize(16);
  textAlign(LEFT);
  text("ROOM" + (currentRoom + 1), 35, 45);

  fill(140);
  textSize(12);
  text("ARROW KEYS TO MOVE", 35, 65);
}

//Draw the room and walls
function drawRoom() {
  background(floorColour);

  fill(wallColour);
  noStroke();

  //top + bottom walls

  rect(0, 0, width, wallThick);
  rect(0, height - wallThick, width, wallThick);

  //left wall
  if (currentRoom === 0) {
    rect(0, 0, wallThick, height);
  }else{
    rect(0, 0, wallThick, doorTop);
    rect(0, doorBottom, wallThick, height - doorBottom);
  }
    

  //right wall 
    if (currentRoom === 3){
      rect(width - wallThick, 0, wallThick, height);
    }else{
      rect(width - wallThick, 0, wallThick, doorTop);
      rect(width - wallThick, doorBottom, wallThick, height - doorBottom);
    }
      }

//Player movement + collision
//Handles player movement using arrow keys, checked on horizontal and vertical axes
//Updates playerMoving so the Room 1 sensor can detect movement

function movePlayer() {

  let half = playerSize/2;
  
  let startX = playerX;
  let startY = playerY;

  let oldX = playerX;
  let oldY = playerY;
  
  // horizontal movement
  if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) {
    playerX -= playerSpeed;
  }

  if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) {
    playerX += playerSpeed;
  }

   //side walls
  let inDoorway = playerY - half >= doorTop && playerY + half <= doorBottom;

  //Math.max() and Math.min restricts player position so they cannot move through the room walls
  
  if (!inDoorway) {
    playerX = Math.max( wallThick + half, Math.min(playerX, canvasWidth - wallThick - half)); 
  } else {
    playerX = Math.max(half, Math.min(playerX, canvasWidth - half));
  }
    //check horizontal collision
    if (checkCollision()){
      playerX = oldX;
    }
  //update old pos
  oldX = playerX;

  // vertical movement
  if (keyIsDown(UP_ARROW) || keyIsDown(87)) {
    playerY -= playerSpeed;
  }

  if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) {
    playerY += playerSpeed;
  }

  //top and bottom walls
  playerY = Math.max(wallThick + half, Math.min(playerY, canvasHeight - wallThick - half));

  //check vertical collision
    if (checkCollision()){
      playerY = oldY;
    }
  //check whether player moved
  playerMoving = playerX !== startX || playerY !== startY;
    }


//Collision checks whether the player is overlapping an obstacle
//Each room and its objects have collision boundaries based on the position + dimensins of the objects, returns true if a collision occurs and false if its clear.

function checkCollision() {

  let half = playerSize/2;

  //ROOM 1 - Bed
  if (currentRoom === 0){
    if(playerX + half >340 && playerX - half < 500 && playerY + half > 200 && playerY - half < 280){
      return true;
    }
  }

  //ROOM 2 - desks and partitions
    if (currentRoom === 1){
      //Desk 1
      if(playerX + half > 230 && playerX - half < 360 && playerY + half > 170 && playerY - half < 235){
        return true;
      }

  //Desk 2
  if (playerX + half > 530 && playerX - half < 660 && playerY + half > 170 && playerY - half < 235){
    return true;
  }

  //Desk 3
      if (playerX + half > 380 && playerX - half < 510 && playerY + half > 390 && playerY - half < 455){
        return true;
      }
      
      // Partition 1
    if (playerX + half > 200 && playerX - half < 215 && playerY + half > 140 && playerY - half < 270) {
      return true;
    }

    if (playerX + half > 215 &&playerX - half < 405 && playerY + half > 140 &&playerY - half < 155) {
      return true;
    }

    // Partition 2
    if (playerX + half > 675 &&playerX - half < 690 && playerY + half > 140 &&playerY - half < 270) {
      return true;
    }

    if (playerX + half > 500 && playerX - half < 675 && playerY + half > 140 && playerY - half < 155) {
      return true;
    }

    // Partition 3
    if ( playerX + half > 350 && playerX - half < 365 && playerY + half > 360 && playerY - half < 485) {
      return true;
    }

    if ( playerX + half > 365 && playerX - half < 555 && playerY + half > 470 && playerY - half < 485) {
      return true;
    }
  }
  //ROOM 3 - Experiment Tubes
  if (currentRoom === 2){
    //Tube 1 
    if (playerX + half > 180 && playerX - half < 290 && playerY + half > 170 && playerY - half < 340){
      return true;
    }
    //Tube 2
    if (playerX + half > 395 && playerX - half < 505 && playerY + half > 170 && playerY - half < 340){
      return true;
    }
    //Tube 3 
    if (playerX + half > 610 && playerX - half < 720 && playerY + half > 170 && playerY - half < 340){
      return true;
    }
  }
  
  //ROOM 4 - Terminal room
  if  (currentRoom === 3){
    //Screen
    if (playerX + half > 340 && playerX - half < 560 && playerY + half > 190 && playerY - half < 275){
      return true;
    }

      //Keyboard
      if (playerX + half > 390 && playerX - half < 510 && playerY + half > 285 && playerY - half < 305){
        return true;
      }
    }
  return false;
}

//===ROOM 1 Movement sensor===//
//Draws room 1 movement sensor and its FOV
//Sensor rotates while scanning, while tracking it follows the player, then turns away when redirecting

function drawRoom1Sensor() {

  if (currentRoom !== 0) return;

  // SCANNING
if (sensorState === "scanning") {

  sensorAngle += sensorSpeed * sensorDirection;

  if (sensorAngle > 1) {
    sensorAngle = 1;
    sensorDirection = -1;
  }

  if (sensorAngle < -1) {
    sensorAngle = -1;
    sensorDirection = 1;
  }
}
  // TRACKING
  //lerp creates the smooth camera movement instead of an instant rotation by gradually moving the sensor's current angle towards its target angle
  
  if (sensorState === "tracking") {
    sensorAngle = lerp(sensorAngle, sensorTargetAngle, 0.12); 
  }

  // REDIRECTING
  if (sensorState === "redirecting") {
    sensorAngle = lerp(sensorAngle, sensorRedirectAngle, 0.08);
  }

  // Draw scanning beam
  push();
  translate(sensorX, sensorY);
  rotate(sensorAngle);

  noStroke();
  fill(200, 20, 20, 45);
  triangle(0, 0, -40, 440, 20, 440);

  pop();

  // Sensor housing
  fill(65, 65, 65);
  rect(sensorX - 20, sensorY - 12, 40, 24);

  // Red light status
  if (sensorState === "scanning"){
  fill(220, 20, 20);
  circle(sensorX, sensorY, 12);
}
  
  if (sensorState === "tracking"){
    let pulse = sin(frameCount * 0.2) * 80; //creates a pulsing visual effect on the sensor

    fill(255, 20, + pulse, 20);
  }
  if (sensorState === "redirecting"){
    fill(255, 120, 20);
    circle(sensorX, sensorY, 12);
  }
}
// Update Room 1 sensor
//Controls the behaviour of the sensor in Room 1
//Player movement activates tracking, sensor follows the player's position and redirects once the timer expires, then returns to normal scanning. 
//Player is eliminated if they move inside the detection area after the detection delay has passed

function updateRoom1Sensor() {

  if (currentRoom !== 0) return;

  // SCANNING
  if (sensorState === "scanning" && playerMoving) {

    sensorState = "tracking";

    //atan2() calculates the angle between sensor and player using their horizontal and vertical distance
    //allows the sensor to turn towards the players position
    
   sensorTargetAngle = atan2(
  sensorX - playerX,
  playerY - sensorY
);

    sensorTimer = sensorFocusTime;
  }

  // TRACKING
  if (sensorState === "tracking") {

   sensorTargetAngle = atan2(
  sensorX - playerX,
  playerY - sensorY
);

    sensorTimer--;

    // One second has passed
    if (sensorTimer <= 0) {

      sensorState = "redirecting";

      // Turn away from the player
      if (sensorTargetAngle > 0) {
        sensorRedirectAngle = -0.85;
      } else {
        sensorRedirectAngle = 0.85;
      }

      // Start redirect timer
      sensorRedirectTimer = 45;
    }
  }

  // REDIRECTING
  if (sensorState === "redirecting") {

    sensorRedirectTimer--;

    if (sensorRedirectTimer <= 0) {

      sensorState = "scanning";

      // Resume scanning in the opposite direction
      sensorDirection = sensorAngle > 0 ? -1 : 1;
    }
  }
  
  // DETECTION
if (
  sensorState === "tracking" &&
  sensorTimer <= sensorFocusTime - sensorDetectionDelay &&
  playerMoving
) {

  let playerOffsetX = playerX - sensorX;
  let playerOffsetY = playerY - sensorY;

  let rotatedX =
    playerOffsetX * cos(sensorAngle) +
    playerOffsetY * sin(sensorAngle);

  let rotatedY =
    -playerOffsetX * sin(sensorAngle) +
    playerOffsetY * cos(sensorAngle);

  if (
    rotatedY > 0 &&
    rotatedY < 440 &&
    Math.abs(rotatedX) < (40 / 440) * rotatedY //Math.abs() returns the positive value of a number, allowing camera to detect the player on either side of its field of vision
    
  ) {
    gameOver = true;
  }
}
}

let sensorTimer = 0;
let sensorFocusTime = 120;
let sensorDetectionDelay = 60;

let playerMoving = false;
let sensorTargetAngle = 0;
let sensorRedirectTimer = 0;
let sensorRedirectAngle = 0;


//Below is Room 2 and Room 3 CCTV
//Draws Room 2 and Room 3 camera and its field of vision.
//Cameras rotate between two angles as if theyre surveilling

//Room 2 CCTV
function drawRoom2Camera(){
  if(currentRoom !== 1) return;
  //Rotate back and forth
  camera1Angle += camera1Speed * camera1Direction;
  if (camera1Angle >= camera1MaxAngle){
    camera1Angle = camera1MaxAngle;
    camera1Direction = -1;
  }
  if (camera1Angle <= camera1MinAngle){
    camera1Angle = camera1MinAngle;
    camera1Direction = 1;
  }
  //draw LOS cone
  push();
  translate(camera1X, camera1Y);
  rotate(camera1Angle);

  noStroke();
  fill(200, 20, 20, 40);

  triangle(0, 0, -camera1Width * camera1Range, camera1Range, camera1Width * camera1Range, camera1Range);
  pop();
  //camera housing
  fill(65, 65, 65);
  rect(camera1X - 18, camera1Y - 10, 36, 20);
  //red light
  fill(220, 20, 20);
  circle(camera1X, camera1Y, 9);
}

//===Room 3 CCTV
function drawRoom3Camera(){
  if (currentRoom !== 2) return;
  //rotation
  camera2Angle += camera2Speed * camera2Direction;
  if (camera2Angle >= camera2MaxAngle){
    camera2Angle = camera2MaxAngle;
    camera2Direction = -1;
  }
  if (camera2Angle <= camera2MinAngle){
    camera2Angle = camera2MinAngle;
    camera2Direction = 1;
  }
  //draw cone
  push();
  translate(camera2X, camera2Y);
  rotate(camera2Angle);

  noStroke();
  fill(200, 20, 20, 40);

  triangle(0, 0, -camera2Width * camera2Range, camera2Range, camera2Width * camera2Range, camera2Range);
  pop();
 //camera housing
  fill(65, 65, 65);
  rect(camera2X - 18, camera2Y - 10, 36, 20);
  //red light
  fill(200, 20, 20);
  circle(camera2X, camera2Y, 9);
}

//Below is checkRoom2camera and checkRoom3camera
//Checks whether player has entered camera field of vision
//Players position is adjusted to account for the camera's rotation
//If player is visible and no obstacle blocks the cameras view, game over state is activated

//Room 2 - camera detection
function checkRoom2Camera(){
 if (currentRoom !==1 || gameOver) return;

  //player position relevant to camera
  
  let playerOffsetX = playerX - camera1X;
  let playerOffsetY = playerY - camera1Y;

//sin() calculates the sine of an angle, using math it adjusts the players position to account for camera rotation
//cos() calculates the cosine of an angle, together with sin() it allows the player's position to be adjusted to match the camera's rotated direction

  let rotatedX = playerOffsetX * cos(camera1Angle) + playerOffsetY * sin(camera1Angle);
  
  let rotatedY = -playerOffsetX * sin(camera1Angle) + playerOffsetY * cos(camera1Angle);

  let blocked = isCameraViewBlocked(camera1X, camera1Y);


  //check if player is in vision
  if (rotatedY > 0 && rotatedY < camera1Range && Math.abs(rotatedX) < camera1Width * rotatedY && !blocked){
  
    gameOver = true;
  }
}
  
  //Move into next room through doorway by checking if the player has reached one of the gaps in the walls, then that current room gets updated, moving the player's position to the entrance of the next room

  function checkDoor(){
    let inDoorway = 
      playerY - playerSize /2 >= doorTop && playerY + playerSize /2 <= doorBottom;
    
    if(!inDoorway) return;

    //enter room to the right
    if (playerX >= width - playerSize/2 && currentRoom <3){
      currentRoom++;
      playerX = playerSize/2 + 2;
    }

    //enter room to the left
    if (playerX <= playerSize/2 && currentRoom > 0){
      currentRoom--;
      playerX = width - playerSize/2 - 2;
    }
  }

//Room 3 - camera detection
function checkRoom3Camera(){

 if (currentRoom !==2 || gameOver) return;

//player pos relative to cam

let playerOffsetX = playerX - camera2X;
let playerOffsetY = playerY - camera2Y;

//adjust cam rotation
let rotatedX = playerOffsetX * cos(camera2Angle) + playerOffsetY * sin(camera2Angle);

let rotatedY = -playerOffsetX * sin(camera2Angle) + playerOffsetY * cos(camera2Angle);

  let blocked = isCameraViewBlocked(camera2X, camera2Y);

  //check if inside cam vision
  if (rotatedY > 0 && rotatedY < camera2Range && Math.abs(rotatedX) < camera2Width * rotatedY && !blocked){
  gameOver = true;
  }
}

//function lineBlockedbyRect will check if line of sight from camera is blocked by the rect of each object using a straight line between the camera and player
//Checks if the line passes through a rectangular obstacle
//Divides the line into small steps and check whether any point overlaps the rect obsacle. Returns true if view is blocked

function lineBlockedByRect(x1, y1, x2, y2, rx, ry, rw, rh){

//Number of points checked along the line between camera and player
//More steps gives a more detailed line of sight check
  
  let steps = 100;
  for (let i = 1; i < steps; i++){ 
    let t = i / steps;

    let checkX = x1 + (x2 - x1) * t;
    let checkY = y1 + (y2 - y1) * t;

    if (checkX > rx && checkX < rx + rw && checkY > ry && checkY < ry + rh){
      return true;
    }
  }
  return false;
}

//Checks if any objects in the room block the camera's view
//Uses the coordinates of Room 2's desks and partitions
//Or Room 3's containment tubes
//Returns true if an obstacle blocks line of sight

function isCameraViewBlocked(cameraX, cameraY){
  
  //room 2 desks
  if (currentRoom === 1){
     return (
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 230, 170, 130, 65) ||
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 530, 170, 130, 65) ||
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 380, 390, 130, 65) ||

      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 200, 140, 15, 130) ||
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 215, 140, 190, 15) ||

      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 675, 140, 15, 130) ||
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 500, 140, 175, 15) ||

      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 350, 360, 15, 125) ||
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 365, 470, 190, 15)
    );
  }

  //room 3 - tubes
  //check obstacles again using tube coords (same as above)

  if (currentRoom ===2){
    return (
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 180, 170, 110, 170) ||
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 395, 170, 110, 170) ||
      lineBlockedByRect(cameraX, cameraY, playerX, playerY, 610, 170, 110, 170)
    );
  }
  return false;
}

//Detects when the player presses E
//If player is standing close enough to the terminal in room 4 the surveillance system is disabled and game ends

function keyPressed() {

  if (key === 'e' || key === 'E') {

    if (
      currentRoom === 3 &&
      playerX > 370 &&
      playerX < 530 &&
      playerY > 305 &&
      playerY < 390 &&
      !surveillanceDisabled
    ) {

      surveillanceDisabled = true;
      gameWon = true;

      glitchSound.play();

    }
  }
}

//Displays the ending screen after surveillance system is disabled
//Draws randomly generated glitch lines with changing text and flickering messages for it to look like a corrupted computer shutdown effect

  function drawShutdownScreen() {

  background(0);

  // Glitch lines
  for (let i = 0; i < 15; i++) {

//random() generates random values to change the position, width and appearance of the glitch effects for the ending screen
    
    let glitchY = random(height);
    let glitchX = random(width);
    let glitchWidth = random(50, 400);

    fill(0, random(100, 255), random(50, 100));
    rect(glitchX, glitchY, glitchWidth, random(1, 5));
  }

  // Main title
  textAlign(CENTER);

  fill(0, 255, 100);
  textSize(34);
  text("SYSTEM FAILURE", width / 2, 220);

  fill(200);
  textSize(18);
  text("SURVEILLANCE OFFLINE", width / 2, 280);

  // Flickering message
  if (frameCount % 20 < 10) {
    fill(255, 0, 0);
    textSize(16);
    text("CONNECTION TERMINATED", width / 2, 340);
  }

  fill(100);
  textSize(12);
  text("SUBJECT 013 - SIGNAL LOST", width / 2, 420);

}

//Displays game over screen when player is detected by one of the cameras

function drawGameOver(){
  background(0);
  fill(200, 20, 20);
  textSize(36);
  textAlign(CENTER);
  text("SUBJECT TERMINATED", canvasWidth/2, 260);

  fill(100, 100, 0);
  textSize(18);
  text("Surveillance System Active", canvasWidth/2, 100);
}
