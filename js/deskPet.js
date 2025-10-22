const petCanvas = document.getElementById('petCanvas');

const dialog = document.getElementById('dialog');

let pet = {
  x: 1/100 * petCanvas.width,
  y: 1/100 * petCanvas.height,
  vx: 0, // 水平速度
  vy: 0, // 垂直速度
  gravity: 0.5, // 重力
  state: 'idle' // 宠物的状态
};

function drawPet() {
  ctx.clearRect(0, 0, petCanvas.width, petCanvas.height);
  ctx.beginPath();
  ctx.arc(pet.x, pet.y, 20, 0, Math.PI * 2);
  ctx.fillStyle = 'pink';
  ctx.fill();
  ctx.closePath();
}

function updatePet() {
  if (pet.state === 'falling') {
    pet.vy += pet.gravity;
    pet.y += pet.vy;
    if (pet.y + 20 > petCanvas.height) {
      pet.y = petCanvas.height - 20;
      pet.vy = 0;
      pet.state = 'idle';
    }
  } else if (pet.state === 'walking') {
    pet.vx = pet.vx ? -pet.vx : 2;
    pet.x += pet.vx;
    if (pet.x < 20 || pet.x > petCanvas.width - 20) {
      pet.vx = -pet.vx;
    }
  }

  drawPet();
}

petCanvas.addEventListener('click', function(event) {
  event.stopPropagation(); // 阻止事件冒泡
  const rect = petCanvas.getBoundingClientRect();
  const mouseX = event.clientX - rect.left;
  const mouseY = event.clientY - rect.top;

  if (mouseX > pet.x - 20 && mouseX < pet.x + 20 &&
      mouseY > pet.y - 20 && mouseY < pet.y + 20) {
    dialog.style.display = 'block';
    dialog.style.left = (event.pageX - 50) + 'px';
    dialog.style.top = (event.pageY - 50) + 'px';
  }
});

function hideDialog() {
  dialog.style.display = 'none';
}

function playWithPet() {
  pet.state = 'falling';
  hideDialog();
}

let dragging = false;
petCanvas.addEventListener('mousedown', function(e) {
  e.stopPropagation(); // 阻止事件冒泡
  const rect = petCanvas.getBoundingClientRect();
  const mouseX = e.clientX - rect.left;
  const mouseY = e.clientY - rect.top;
  if (mouseX > pet.x - 20 && mouseX < pet.x + 20 &&
      mouseY > pet.y - 20 && mouseY < pet.y + 20) {
    dragging = true;
  }
});

petCanvas.addEventListener('mousemove', function(e) {
  if (dragging) {
    const rect = petCanvas.getBoundingClientRect();
    pet.x = e.clientX - rect.left;
    pet.y = e.clientY - rect.top;
    drawPet();
  }
});

petCanvas.addEventListener('mouseup', function() {
  dragging = false;
});

function loop() {updatePet();
    requestAnimationFrame(loop);
  }

  loop();