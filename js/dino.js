 let gameCanvas = document.getElementById('canvas');
        const gamectx = gameCanvas.getContext('2d');

        // 游戏对象
        const dino = {
            x: 50,
            y: 200,
            width: 40,
            height: 60,
            jumping: true,
            jumpSpeed: 0,
            gravity: 0.6,
            speed: { x: 0, y: 0 },
            maxSpeed: 20
        };

        const earth = {
            x: 0,
            y: 460,
            width: 1700,
            height: 3
        };

const obstacles = [];
		

        let canPlay = true;
        let gameSpeed = 5;
        let score = 0;
        let gameOver = false;
        let timeFactor = 1;
        let isDragging = false;
        let dragStartX = 0;
        let dragStartY = 0;
        let dragEndX = 0;
        let dragEndY = 0;

        // 帧缓冲变量
        let lastTime = 0;
        const MAX_DELTA_TIME = 50;

function gameLoop(currentTime) {
			if(!canPlay)gameOver=true;
            let deltaTime = currentTime - lastTime;
            lastTime = currentTime;

            if (deltaTime > MAX_DELTA_TIME) {
                deltaTime = MAX_DELTA_TIME;
            }

            update(deltaTime);
            draw();

            if (!gameOver) {
                requestAnimationFrame(gameLoop);
            }
        }

function obstacleSummon(mode,bornX, bornY) { 
	switch (mode) {
            case 1:
obstacles.push({
                    x: bornX + 20,
                    y: bornY - 40,
                    width: 30,
                    height: 40
});
			break;
		case 2:
			obstacles.push({
                    x: bornX + 20,
                    y: bornY - 80,
                    width: 30,
                    height: 80
});
		default:
			break;
	}

}
function obstacleUpdate(timeFactor) { }

        function update(deltaTime) {
            const normalizedDeltaTime = deltaTime / (1000 / 60);

            // 更新恐龙位置
            dino.x += dino.speed.x * timeFactor * normalizedDeltaTime;
            dino.y += dino.speed.y * timeFactor * normalizedDeltaTime;

            // 应用重力
			
			if(dino.speed.x > 0&&checkCollision(dino,earth))
				dino.speed.x -= 0.3 * timeFactor * normalizedDeltaTime; // 摩擦力
			else if(dino.speed.x < 0&&checkCollision(dino,earth))
				dino.speed.x += 0.3 * timeFactor * normalizedDeltaTime; // 摩擦力

			// 碰撞检测
			
            if (checkCollision(dino, earth)) {
                dino.y-=dino.speed.y * timeFactor * normalizedDeltaTime;
                dino.speed.y = 0;
                dino.jumping = false;
            }else dino.speed.y += dino.gravity * timeFactor * normalizedDeltaTime;

			// 边界检查
			dino.y =  Math.max(dino.y, 0);
            dino.x = Math.max(0, Math.min(dino.x, gameCanvas.width - dino.width));
            
            // 生成障碍物
            if (Math.random() < 0.02 * timeFactor) {
				obstacleSummon(1,earth.x + earth.width, earth.y-Math.random()*500);
			}
			else if (Math.random() < 0.01 * timeFactor) {
				obstacleSummon(2,earth.x + earth.width, earth.y-Math.random()*500);
			}

            // 移动和移除障碍物
            for (let i = obstacles.length - 1; i >= 0; i--) {
                obstacles[i].x -= gameSpeed * timeFactor * normalizedDeltaTime;
                if (checkCollision(dino, obstacles[i])) {
                    gameOver = true;
                }
                if (obstacles[i].x + obstacles[i].width < 0) {
                    obstacles.splice(i, 1);
                    score++;
                }
            }

            if (dino.y > gameCanvas.height) gameOver = true;

            // 增加游戏难度
            gameSpeed += 0.001 * timeFactor * normalizedDeltaTime;
        }

        function draw() {
            gamectx.clearRect(0, 0, gameCanvas.width, gameCanvas.height);

            gamectx.fillStyle = '#000';
            gamectx.fillRect(earth.x, earth.y, earth.width, earth.height);

            gamectx.fillStyle = '#333';
            gamectx.fillRect(dino.x, dino.y, dino.width, dino.height);

            gamectx.fillStyle = '#666';
            obstacles.forEach(obstacle => {
                gamectx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
            });

            gamectx.fillStyle = '#000';
            gamectx.font = '20px Arial';
            gamectx.fillText(`得分: ${score}`, 10, 30);

            gamectx.fillText('在屏幕上任意位置拖动进行蓄力，释放后恐龙会射出', 10, gameCanvas.height - 10);

           if (isDragging) {
    drawArrow(dino.x + dino.width / 2, dino.y + dino.height / 2, 
              Math.atan2(dragEndY - dragStartY, dragEndX - dragStartX), Math.sqrt((dragEndX - dragStartX) ** 2 + (dragEndY - dragStartY) ** 2)/10, 'red', 2);
}


            if (gameOver) {
                gamectx.fillStyle = 'rgba(0, 0, 0, 0.5)';
                gamectx.fillRect(0, 0, gameCanvas.width, gameCanvas.height);
                gamectx.fillStyle = '#fff';
                gamectx.font = '40px Arial';
                gamectx.fillText('游戏结束!', gameCanvas.width / 2 - 80, gameCanvas.height / 2);
                gamectx.font = '20px Arial';
                gamectx.fillText('点击重新开始', gameCanvas.width / 2 - 80, gameCanvas.height / 2 + 40);
            }
        }

       function drawArrow(fromX, fromY, angle, length, color, lineWidth) {
    const headlen = 10; // 箭头大小
    const toX = fromX + Math.cos(angle) * length; // 计算终点 X 坐标
    const toY = fromY + Math.sin(angle) * length; // 计算终点 Y 坐标

    gamectx.strokeStyle = color;
    gamectx.lineWidth = lineWidth;
    
    gamectx.beginPath();
    gamectx.moveTo(fromX, fromY);
    gamectx.lineTo(toX, toY);
    
    // 绘制箭头的两侧
    gamectx.lineTo(toX - headlen * Math.cos(angle - Math.PI / 6), toY - headlen * Math.sin(angle - Math.PI / 6));
    gamectx.moveTo(toX, toY);
    gamectx.lineTo(toX - headlen * Math.cos(angle + Math.PI / 6), toY - headlen * Math.sin(angle + Math.PI / 6));
    
    gamectx.stroke();
}

        function checkCollision(rect1, rect2) {
            return rect1.x < rect2.x + rect2.width &&
                   rect1.x + rect1.width > rect2.x &&
                   rect1.y < rect2.y + rect2.height &&
                   rect1.y + rect1.height > rect2.y;
        }

        let pressStartTime = 0;
const LONG_PRESS_TIME = 100; // 长按时长，单位是毫秒，例如900毫秒（0.9秒）
let longPressTimer = null;

// 修改 mousedown 事件处理器
document.addEventListener('mousedown', (e) => {
    if (e.button === 0 && !gameOver) {
        const rect = gameCanvas.getBoundingClientRect();
        dragStartX = e.clientX - rect.left;
        dragStartY = e.clientY - rect.top;
        
        // 记录鼠标按下的时间
        pressStartTime = Date.now();
        
        // 启动长按定时器
        longPressTimer = setTimeout(() => {
            isDragging = true;
            timeFactor = 0.05; // 蓄力时减慢游戏速度
        }, LONG_PRESS_TIME);
    } else if (gameOver) {
        resetGame();
    }
});
document.addEventListener('keydown', (e) => { 
	if(e.code === 'Space' )canPlay = !canPlay;
});
        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                const rect = gameCanvas.getBoundingClientRect();
                dragEndX = e.clientX - rect.left;
                dragEndY = e.clientY - rect.top;
            }
        });

        document.addEventListener('mouseup', (e) => {
    if (e.button === 0) {
        clearTimeout(longPressTimer); // 清除定时器
        
        if (isDragging) {
            const rect = gameCanvas.getBoundingClientRect();
            dragEndX = e.clientX - rect.left;
            dragEndY = e.clientY - rect.top;

            // 计算发射方向和速度
            const dx = dragStartX - dragEndX;
            const dy = dragStartY - dragEndY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            // 速度与拖动距离成正比，但有上限
            const speedFactor = Math.min(distance/30, 10);
            dino.speed.x = (dx / distance) * speedFactor;
            dino.speed.y = (dy / distance) * speedFactor * 1.25;

            isDragging = false;
            timeFactor = 1; // 恢复正常游戏速度
        } else {
            // 如果不是长按，则取消蓄力状态
            isDragging = false;
            timeFactor = 1; // 如果需要，可以恢复默认的时间因子
        }
    }
});

        document.addEventListener('contextmenu', (e) => {
            e.preventDefault();
        });

        document.addEventListener('mousewheel', (e) => {
            e.preventDefault();
        }, { passive: false });

        function resetGame() {
            dino.x = 50;
            dino.y = 200;
            dino.jumping = true;
            dino.speed = { x: 0, y: 0 };
            isDragging = false;
            obstacles.length = 0;
            gameSpeed = 5;
            score = 0;
            gameOver = false;
            timeFactor = 1;
            lastTime = performance.now();
            gameLoop(performance.now());
        }

        gameLoop(performance.now());