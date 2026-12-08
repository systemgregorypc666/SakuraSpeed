import { Car } from './car.js';
import { InputHandler } from './input.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = 0;
        this.height = 0;
        this.car = null;
        this.input = new InputHandler();
        this.lastTime = 0;
        this.isRunning = false;
        this.roadOffset = 0;
        this.score = 0;
        this.traffic = [];
        this.stars = [];
        this.difficulty = 'basic';
        this.spawnTimer = 0;
        this.starTimer = 0;

        // Sonido de motor
        this.audioCtx = null;
        this.engineOsc = null;
        this.engineGain = null;

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;
        if (this.car) this.car.resetPosition(this.width, this.height);
    }

    initAudio() {
        this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        this.engineOsc = this.audioCtx.createOscillator();
        this.engineGain = this.audioCtx.createGain();

        this.engineOsc.type = 'sawtooth';
        this.engineOsc.frequency.value = 50;
        this.engineGain.gain.value = 0.0;

        this.engineOsc.connect(this.engineGain);
        this.engineGain.connect(this.audioCtx.destination);
        this.engineOsc.start();
    }

    start(difficulty = 'basic') {
        this.difficulty = difficulty;
        this.car = new Car(this.width / 2, this.height - 190);
        this.traffic = [];
        this.stars = [];
        this.score = 0;
        this.isRunning = true;
        this.lastTime = performance.now();

        if (!this.audioCtx) this.initAudio();

        requestAnimationFrame((t) => this.loop(t));
    }

    loop(timestamp) {
        if (!this.isRunning) return;
        const dt = Math.min((timestamp - this.lastTime) / 1000, 0.05);
        this.lastTime = timestamp;

        this.update(dt);
        this.draw();
        requestAnimationFrame((t) => this.loop(t));
    }

    update(dt) {
        this.car.update(this.input, dt);

        // Sonido motor
        if (this.engineGain) {
            const vol = Math.min(this.car.speed / 500, 0.18);
            this.engineGain.gain.setTargetAtTime(vol, this.audioCtx.currentTime, 0.08);
            this.engineOsc.frequency.setTargetAtTime(50 + this.car.speed * 0.35, this.audioCtx.currentTime, 0.1);
        }

        this.roadOffset += this.car.speed * dt * 1.15;
        if (this.roadOffset > 140) this.roadOffset -= 140;

        // Spawn tráfico
        this.spawnTimer += dt;
        const spawnRate = this.difficulty === 'basic' ? 1.8 : 0.9;
        if (this.spawnTimer > spawnRate) {
            this.spawnTimer = 0;
            this.spawnTraffic();
        }

        // Spawn estrellas
        this.starTimer += dt;
        if (this.starTimer > 1.4) {
            this.starTimer = 0;
            this.spawnStar();
        }

        // Actualizar tráfico
        for (let i = this.traffic.length - 1; i >= 0; i--) {
            const t = this.traffic[i];
            t.y += (t.speed + this.car.speed * 0.3) * dt;

            // Colisión simple
            if (Math.abs(t.x - this.car.x) < 50 && Math.abs(t.y - this.car.y) < 70) {
                this.car.speed *= 0.45; // golpe
            }

            if (t.y > this.height + 100) this.traffic.splice(i, 1);
        }

        // Actualizar estrellas
        for (let i = this.stars.length - 1; i >= 0; i--) {
            const s = this.stars[i];
            s.y += this.car.speed * dt * 0.9;

            if (Math.abs(s.x - this.car.x) < 40 && Math.abs(s.y - this.car.y) < 50) {
                this.score += 1;
                this.car.boostPoints = Math.min(this.car.boostPoints + 1, 12);
                this.stars.splice(i, 1);
            } else if (s.y > this.height + 50) {
                this.stars.splice(i, 1);
            }
        }

        // UI
        document.getElementById('speed').textContent = `${Math.round(this.car.speed * 0.85)} km/h`;
        document.getElementById('score').textContent = `★ ${this.score}`;
        document.getElementById('boost').textContent = `Boost: ${this.car.boostPoints}`;
    }

    spawnTraffic() {
        const roadWidth = this.width * 0.55;
        const roadX = (this.width - roadWidth) / 2;
        const lanes = [roadX + roadWidth * 0.25, roadX + roadWidth * 0.5, roadX + roadWidth * 0.75];
        const x = lanes[Math.floor(Math.random() * lanes.length)];
        const speed = this.difficulty === 'basic' ? 80 + Math.random() * 60 : 140 + Math.random() * 100;
        const colors = ['#42a5f5', '#66bb6a', '#ffa726', '#ab47bc', '#26c6da'];
        this.traffic.push({
            x: x,
            y: -120,
            width: 50,
            height: 90,
            speed: speed,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }

    spawnStar() {
        const roadWidth = this.width * 0.55;
        const roadX = (this.width - roadWidth) / 2;
        const x = roadX + 40 + Math.random() * (roadWidth - 80);
        this.stars.push({ x: x, y: -50, radius: 14 });
    }

    draw() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.width, this.height);
        this.drawBackground();
        this.drawRoad();

        // Estrellas
        for (const s of this.stars) {
            this.drawStar(ctx, s.x, s.y, s.radius);
        }

        // Tráfico
        for (const t of this.traffic) {
            ctx.fillStyle = t.color;
            ctx.beginPath();
            ctx.roundRect(t.x - t.width/2, t.y - t.height/2, t.width, t.height, 8);
            ctx.fill();
        }

        this.car.draw(ctx);
    }

    drawStar(ctx, x, y, r) {
        ctx.save();
        ctx.translate(x, y);
        ctx.fillStyle = '#ffeb3b';
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
            ctx.lineTo(Math.cos((18 + i * 72) * Math.PI / 180) * r, -Math.sin((18 + i * 72) * Math.PI / 180) * r);
            ctx.lineTo(Math.cos((54 + i * 72) * Math.PI / 180) * r * 0.45, -Math.sin((54 + i * 72) * Math.PI / 180) * r * 0.45);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
    }

    drawBackground() {
        const ctx = this.ctx;
        const roadWidth = this.width * 0.55;
        const roadX = (this.width - roadWidth) / 2;

        ctx.fillStyle = '#66bb6a';
        ctx.fillRect(0, 0, roadX, this.height);
        ctx.fillRect(roadX + roadWidth, 0, this.width - (roadX + roadWidth), this.height);

        ctx.fillStyle = '#2e7d32';
        for (let i = 0; i < 14; i++) {
            const y = ((i * 150) - this.roadOffset * 0.65) % (this.height + 150) - 80;
            this.drawTree(ctx, roadX - 90, y);
            this.drawTree(ctx, roadX + roadWidth + 90, y);
        }
    }

    drawTree(ctx, x, y) {
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(x - 7, y + 25, 14, 35);
        ctx.fillStyle = '#2e7d32';
        ctx.beginPath();
        ctx.arc(x, y + 10, 32, 0, Math.PI * 2);
        ctx.fill();
    }

    drawRoad() {
        const ctx = this.ctx;
        const roadWidth = this.width * 0.55;
        const roadX = (this.width - roadWidth) / 2;

        ctx.fillStyle = '#424242';
        ctx.fillRect(roadX, 0, roadWidth, this.height);

        ctx.strokeStyle = '#ff80ab';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(roadX, 0);
        ctx.lineTo(roadX, this.height);
        ctx.moveTo(roadX + roadWidth, 0);
        ctx.lineTo(roadX + roadWidth, this.height);
        ctx.stroke();

        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 7;
        ctx.setLineDash([55, 45]);
        ctx.lineDashOffset = -this.roadOffset;
        ctx.beginPath();
        ctx.moveTo(this.width / 2, 0);
        ctx.lineTo(this.width / 2, this.height);
        ctx.stroke();
        ctx.setLineDash([]);
    }
}
