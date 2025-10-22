const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

// 创建缓冲画布
const bufferCanvas = document.createElement('canvas');
const bufferCtx = bufferCanvas.getContext('2d');

canvas.width = bufferCanvas.width = window.innerWidth;
canvas.height = bufferCanvas.height = window.innerHeight;

const particles = [];
let hue = 0;

// 固定帧率设置
const FPS = 30;
const frameInterval = 1000 / FPS;
let lastFrameTime = 0;

// 粒子生成频率控制
let particleGenerationInterval = 15; // 默认每100毫秒生成一个粒子
let lastParticleTime = 0;

window.addEventListener('resize', function() {
    canvas.width = bufferCanvas.width = window.innerWidth;
    canvas.height = bufferCanvas.height = window.innerHeight;
});

function handleMouseMove(event) {
    const currentTime = Date.now();
    if (currentTime - lastParticleTime > particleGenerationInterval) {
        const { clientX, clientY } = event;
        const newParticle = new Particle(clientX, clientY);

        for (let particle of particles) {
            const dx = particle.x - newParticle.x;
            const dy = particle.y - newParticle.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100 && Math.random() < 0.1) {
                newParticle.connectTo(particle);
            }
        }

        particles.push(newParticle);
        lastParticleTime = currentTime;
    }
}

document.addEventListener('mousemove', handleMouseMove, true);

// 添加控制粒子生成频率的函数
function setParticleGenerationInterval(interval) {
    particleGenerationInterval = interval;
}

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 10 + 1;
        this.angle = Math.random() * 5 * Math.PI;
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${hue}, 0%, 100%)`;
        this.connections = [];
    }

    update(deltaTime) {
        const timeScale = deltaTime / (1000 / 60); // 归一化时间比例
        this.x += this.speedX  * timeScale *0.7;
        this.y += this.speedY  * timeScale *0.7;
        this.size -= 0.1 * timeScale;
    }

    draw(context) {
        context.fillStyle = this.color;

        const p1 = { x: this.x, y: this.y };
        const p2 = { x: this.x + this.size * Math.cos(this.angle - Math.PI / 3), y: this.y + this.size * Math.sin(this.angle - Math.PI / 3) };
        const p3 = { x: this.x + (p2.x - this.x) * Math.cos(Math.PI / 3) - (p2.y - this.y) * Math.sin(Math.PI / 3), y: this.y + (p2.x - this.x) * Math.sin(Math.PI / 3) + (p2.y - this.y) * Math.cos(Math.PI / 3) };

        context.beginPath();
        context.moveTo(p1.x, p1.y);
        context.lineTo(p2.x, p2.y);
        context.lineTo(p3.x, p3.y);
        context.closePath();
        context.fill();
    }

    connectTo(other) {
        this.connections.push(other);
        other.connections.push(this);
    }
}

function handleParticles(context, deltaTime) {
    for (let i = 0; i < particles.length; i++) {
        particles[i].update(deltaTime);
        particles[i].draw(context);

        for (let connection of particles[i].connections) {
            const dx = particles[i].x - connection.x;
            const dy = particles[i].y - connection.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 500) {
                context.beginPath();
                context.strokeStyle = particles[i].color;
                context.lineWidth = 0.2;
                context.moveTo(particles[i].x, particles[i].y);
                context.lineTo(connection.x, connection.y);
                context.stroke();
                context.closePath();
            }
        }

        if (particles[i].size <= 0.2) {
            for (let connection of particles[i].connections) {
                const index = connection.connections.indexOf(particles[i]);
                if (index > -1) {
                    connection.connections.splice(index, 1);
                }
            }
            particles.splice(i, 1);
            i--;
        }
    }
}

function animate(currentTime) {
    requestAnimationFrame(animate);

    const deltaTime = currentTime - lastFrameTime;

    if (deltaTime >= frameInterval) {
        // 更新上一帧的时间
        lastFrameTime = currentTime - (deltaTime % frameInterval);

        // 清除缓冲画布
        bufferCtx.clearRect(0, 0, bufferCanvas.width, bufferCanvas.height);

        // 在缓冲画布上绘制
        handleParticles(bufferCtx, deltaTime);
        hue += 10 * Math.random() - 1;

        // 清除主画布
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // 将缓冲画布内容绘制到主画布上
        ctx.drawImage(bufferCanvas, 0, 0);
    }
}

animate(0);

