const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
let hue = 0;

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

// 定义 handleMouseMove 函数
function handleMouseMove(event) {
   

    const { clientX, clientY } = event;
    const newParticle = new Particle(clientX, clientY);

    // 与最近的几个粒子建立连接（带概率）
    for (let particle of particles) {
        const dx = particle.x - newParticle.x;
        const dy = particle.y - newParticle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100 && Math.random() < 0.03) { // 20% 的概率建立连接
            newParticle.connectTo(particle);
        }
    }

    particles.push(newParticle);
}

// 使用全局 document 级别的 mousemove 事件监听器
document.addEventListener('mousemove', handleMouseMove, true); // 在捕获阶段处理事件

// 获取 .clock 元素




class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 10 + 1; // 假设等边三角形的边长为size
        this.angle = Math.random() * 5 * Math.PI; // 三角形的方向角度
        this.speedX = Math.random() * 3 - 1.5; // 增加速度范围
        this.speedY = Math.random() * 3 - 1.5; // 增加速度范围
        this.color = `hsl(${hue}, 0%, 100%)`; // 饱和度设置为20%
        this.connections = []; // 与该粒子连接的其他粒子
    }

    update() {
        this.x += this.speedX*0.3;
        this.y += this.speedY*0.3;
        this.size -= 0.03;
    }

    draw() {
        ctx.fillStyle = this.color;

        // 计算三角形顶点
        const p1 = { x: this.x, y: this.y };
        const p2 = { x: this.x + this.size * Math.cos(this.angle - Math.PI / 3), y: this.y + this.size * Math.sin(this.angle - Math.PI / 3) };
        const p3 = { x: this.x + (p2.x - this.x) * Math.cos(Math.PI / 3) - (p2.y - this.y) * Math.sin(Math.PI / 3), y: this.y + (p2.x - this.x) * Math.sin(Math.PI / 3) + (p2.y - this.y) * Math.cos(Math.PI / 3) };

        // 绘制等边三角形
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.closePath();
        ctx.fill();
    }

    // 添加连接
    connectTo(other) {
        this.connections.push(other);
        other.connections.push(this);
    }
}

function handleParticles() {
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        // 绘制固定连接
        for (let connection of particles[i].connections) {
            const dx = particles[i].x - connection.x;
            const dy = particles[i].y - connection.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 500) {
                ctx.beginPath();
                ctx.strokeStyle = particles[i].color;
                ctx.lineWidth = 0.2;
                ctx.moveTo(particles[i].x, particles[i].y);
                ctx.lineTo(connection.x, connection.y);
                ctx.stroke();
                ctx.closePath();
            }
        }

        // 删除过小的粒子
        if (particles[i].size <= 0.2) {
            // 移除所有与此粒子相关的连接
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

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    handleParticles();
    hue += 10 * Math.random() - 1; // 更新 hue
    requestAnimationFrame(animate);
}

animate();