const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const particles = [];
let hue = 600;

window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});

canvas.addEventListener('mousemove', function(event) {
    const { offsetX, offsetY } = event;
    particles.push(new Particle(offsetX, offsetY));
});

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 10 + 1; // 假设等边三角形的边长为size
        this.angle = Math.random() * 5 * Math.PI; // 三角形的方向角度
        this.speedX = Math.random() * 3 - 1.5;
        this.speedY = Math.random() * 3 - 1.5;
        this.color = `hsl(${hue}, 20%, 70%)`; // 饱和度设置为20%
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.size -= 0.1;
    }

    draw() {
		 ctx.fillStyle = this.color;

        // 计算三角形顶点
        const p1 = {
            x: this.x,
            y: this.y
        };
        const p2 = {
            x: this.x + this.size * Math.cos(this.angle - Math.PI / 3),
            y: this.y + this.size * Math.sin(this.angle - Math.PI / 3)
        };
        const p3 = {//为p2的和p1的边旋转60度
            x: this.x + (p2.x - this.x) * Math.cos(Math.PI / 3) - (p2.y - this.y) * Math.sin(Math.PI / 3),
        y: this.y + (p2.x - this.x) * Math.sin(Math.PI / 3) + (p2.y - this.y) * Math.cos(Math.PI / 3)
            
        };

        // 绘制等边三角形
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.closePath();
        ctx.fill();
        
    }
}

function handleParticles() {
    for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();

        for (let j = i; j < particles.length; j++) {
            const dx = particles[i].x - particles[j].x;
            const dy = particles[i].y - particles[j].y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 100&&Math.random()<0.05) {
                ctx.beginPath();
                ctx.strokeStyle = particles[i].color;
                ctx.lineWidth = 0.2;
                ctx.moveTo(particles[i].x, particles[i].y);
				ctx.lineTo(particles[j].x, particles[j].y);
				ctx.lineTo(particles[j].x, particles[j].y);
				ctx.lineTo(particles[i].x, particles[i].y);
				ctx.lineTo(particles[i].x, particles[i].y);
				ctx.lineTo(particles[j].x, particles[j].y);
				
                ctx.stroke();
                ctx.closePath();
            }
        }

        if (particles[i].size <= 0.2) {// 粒子消失条件
            particles.splice(i, 1);
            i--;
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    handleParticles();
    hue += 10*Math.random() - 1;
    requestAnimationFrame(animate);
}

animate();
