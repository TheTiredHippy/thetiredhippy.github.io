const player = document.querySelector(".game-player");

let playerX = 50;
const playerSpeed = 2;

document.addEventListener("keydown", function(event) {

if (event.key === "ArrowRight" || event.key.toLowerCase() === "d") {
  playerX += playerSpeed;
}

if (event.key === "ArrowLeft" || event.key.toLowerCase() === "a") {
  playerX -= playerSpeed;
}

  player.style.left = playerX + "%";

});
const gameArea = document.querySelector(".game-placeholder");

gameArea.addEventListener("click", function() {
  gameArea.classList.remove("paused");
});
