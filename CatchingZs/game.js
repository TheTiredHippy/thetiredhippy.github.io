const gameArea = document.querySelector(".game-placeholder");
const player = document.querySelector(".game-player");
const fallingZ = document.querySelector(".game-z");
const caughtCounter = document.querySelector("#caught-count");
const fallingToken = document.querySelector(".game-zzz-token");
let caughtCount = 0;
const gameWorld = document.querySelector(".game-world");

function positionZRandomly() {
  const maxX = gameWorld.clientWidth - fallingZ.offsetWidth;
  const randomX = Math.random() * Math.max(0, maxX);

  fallingZ.style.left = randomX + "px";
}

function positionTokenRandomly() {
  const maxX = gameWorld.clientWidth - fallingToken.offsetWidth;
  const randomX = Math.random() * Math.max(0, maxX);

  fallingToken.style.left = randomX + "px";
}
positionZRandomly();
let zY = -40;
const zFallSpeed = 420;

const zMinSpawnDelay = 2;
const zMaxSpawnDelay = 4;

// ZZZ-Token settings
let tokenY = -50;
const tokenFallSpeed = 500;

const tokenMinSpawnDelay = 20;
const tokenMaxSpawnDelay = 30;

let tokenWaiting = true;
let tokenSpawnTimer = tokenMinSpawnDelay +
  Math.random() * (tokenMaxSpawnDelay - tokenMinSpawnDelay);

let zWaiting = false;
let zSpawnTimer = 0;

let playerX = 50;
let playerY = 0;

let velocityY = 0;
const jumpStrength = 900;
const gravity = 3500;

const keysPressed = {};

document.addEventListener("keydown", function(event) {
  if (gameArea.classList.contains("paused")) return;

  if (event.code === "Space") {
    event.preventDefault();
  }

  if (event.repeat) return;

  keysPressed[event.key.toLowerCase()] = true;
});

document.addEventListener("keyup", function(event) {
  keysPressed[event.key.toLowerCase()] = false;
});
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") {
    gameArea.classList.toggle("paused");
  }
});
function updatePlayer(deltaTime) {
  const movementSpeed = 90;

  if (keysPressed["arrowright"] || keysPressed["d"]) {
    playerX += movementSpeed * deltaTime;
  }

  if (keysPressed["arrowleft"] || keysPressed["a"]) {
    playerX -= movementSpeed * deltaTime;
  }

  const maxPlayerX = 100 - (player.offsetWidth / gameArea.offsetWidth * 100);
  playerX = Math.max(0, Math.min(maxPlayerX, playerX));

  player.style.left = playerX + "%";

// Jumping
if (keysPressed[" "] && playerY === 0 && velocityY === 0) {
  velocityY = jumpStrength;
}

keysPressed[" "] = false;

  // Gravity and vertical movement
  velocityY -= gravity * deltaTime;
  playerY += velocityY * deltaTime;

  // Ground collision
  if (playerY < 0) {
    playerY = 0;
    velocityY = 0;
  }

  player.style.bottom = (40 + playerY) + "px";
}

gameArea.addEventListener("click", function() {
  gameArea.classList.remove("paused");
});
document.addEventListener("click", function(event) {
  if (!gameArea.contains(event.target)) {
    gameArea.classList.add("paused");
  }
});
let lastTime = null;

function gameLoop(timestamp) {
const deltaTime = lastTime === null ? 0 : (timestamp - lastTime) / 1000;
lastTime = timestamp;

  if (!gameArea.classList.contains("paused")) {
    updatePlayer(deltaTime);

    if (zWaiting) {
      zSpawnTimer -= deltaTime;

      if (zSpawnTimer <= 0) {
        zY = -fallingZ.offsetHeight;
        positionZRandomly();
        fallingZ.style.top = zY + "px";
        fallingZ.style.display = "block";
        zWaiting = false;
      }

    } else {
      zY += zFallSpeed * deltaTime;

      const groundHeight = 40;
      const zHeight = fallingZ.offsetHeight;
      const groundTop = gameWorld.offsetHeight - groundHeight;

      if (zY + zHeight >= groundTop) {
        fallingZ.style.display = "none";
        zWaiting = true;

        zSpawnTimer = zMinSpawnDelay +
          Math.random() * (zMaxSpawnDelay - zMinSpawnDelay);

      } else {
        fallingZ.style.top = zY + "px";

        const playerRect = player.getBoundingClientRect();
        const zRect = fallingZ.getBoundingClientRect();

        const caught =
          playerRect.left < zRect.right &&
          playerRect.right > zRect.left &&
          playerRect.top < zRect.bottom &&
          playerRect.bottom > zRect.top;

        if (caught) {
          caughtCount++;
          caughtCounter.textContent = caughtCount;

          fallingZ.style.display = "none";
          zWaiting = true;

          zSpawnTimer = zMinSpawnDelay +
            Math.random() * (zMaxSpawnDelay - zMinSpawnDelay);
        }
      }
    }

    // ZZZ-Token spawning and movement
    if (tokenWaiting) {
      tokenSpawnTimer -= deltaTime;

      if (tokenSpawnTimer <= 0) {
        tokenY = -fallingToken.offsetHeight;
        positionTokenRandomly();
        fallingToken.style.top = tokenY + "px";
        fallingToken.style.display = "block";
        tokenWaiting = false;
      }
    } else {
      tokenY += tokenFallSpeed * deltaTime;

      const tokenGroundTop = gameWorld.offsetHeight - 40;

      if (tokenY + fallingToken.offsetHeight >= tokenGroundTop) {
        fallingToken.style.display = "none";
        tokenWaiting = true;
      } else {
        fallingToken.style.top = tokenY + "px";

        const playerRect = player.getBoundingClientRect();
        const tokenRect = fallingToken.getBoundingClientRect();

        const collected =
          playerRect.left < tokenRect.right &&
          playerRect.right > tokenRect.left &&
          playerRect.top < tokenRect.bottom &&
          playerRect.bottom > tokenRect.top;

        if (collected) {
          caughtCount += 10;
          caughtCounter.textContent = caughtCount;

          fallingToken.style.display = "none";
          tokenWaiting = true;
        }
      }

      if (tokenWaiting) {
        tokenSpawnTimer = tokenMinSpawnDelay +
          Math.random() * (tokenMaxSpawnDelay - tokenMinSpawnDelay);
      }
    }
  }

  requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
