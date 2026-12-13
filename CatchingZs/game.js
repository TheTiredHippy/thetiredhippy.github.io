const gameArea = document.querySelector(".game-placeholder");
const player = document.querySelector(".game-player");

let playerX = 50;
const playerSpeed = 0.2;

const keysPressed = {};

document.addEventListener("keydown", function(event) {
  if (gameArea.classList.contains("paused")) return;
  keysPressed[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
  keysPressed[event.key.toLowerCase()] = false;
});
function updatePlayer() {

  if (keysPressed["arrowright"] || keysPressed["d"]) {
    playerX += playerSpeed;
  }

  if (keysPressed["arrowleft"] || keysPressed["a"]) {
    playerX -= playerSpeed;
  }

  playerX = Math.max(0, Math.min(100, playerX));

  player.style.left = playerX + "%";

}

gameArea.addEventListener("click", function() {
  gameArea.classList.remove("paused");
});
document.addEventListener("click", function(event) {
  if (!gameArea.contains(event.target)) {
    gameArea.classList.add("paused");
  }
});
function gameLoop() {
  if (!gameArea.classList.contains("paused")) {
    updatePlayer();
  }

  requestAnimationFrame(gameLoop);
}

gameLoop();
