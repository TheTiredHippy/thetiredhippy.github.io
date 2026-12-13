const player = document.querySelector(".game-player");

let playerX = 50;
const playerSpeed = 2;

document.addEventListener("keydown", function(event) {
    if (gameArea.classList.contains("paused")) return;

if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
  playerX += playerSpeed;
}

if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
  playerX -= playerSpeed;
}
playerX = Math.max(0, Math.min(100, playerX));
  player.style.left = playerX + "%";

});
const gameArea = document.querySelector(".game-placeholder");

gameArea.addEventListener("click", function() {
  gameArea.classList.remove("paused");
});
document.addEventListener("click", function(event) {
  if (!gameArea.contains(event.target)) {
    gameArea.classList.add("paused");
  }
});
