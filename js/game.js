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

        this.roadOffset = 0; // para el movimiento de la carretera

        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.width = this.canvas.width = window.innerWidth;
        this.height = this.canvas.height = window.innerHeight;

        if (this.car) {
            this.car.resetPosition(this.width, this.height);
        }
    }

    start() {
        this.car = new Car(this.width / 2, this.height - 180);
        this.isRunning = true;
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    loop(timestamp) {
        if (!this.isRunning) return;

        const deltaTime = Math.min((timestamp - this.lastTime) / 1000, 0.05);
        this.lastTime = timestamp;

        this.update(deltaTime);
        this.draw();

        requestAnimationFrame((t) => this.loop(t));
    }

    update(dt) {
        this.car.update(this.input, dt);

        // Mover la carretera según la velocidad
        this.roadOffset += this.car.speed * dt * 1.1;
        if (this.roadOffset > 120) this.roadOffset -= 120;

        // Actualizar UI
        document.getElementById('speed').textContent = `${Math.round(this.car.speed * 0.9)} km/h`;
    }

    draw() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.width, this.height);

        this.drawBackground();
        this.drawRoad();
        this.car.draw(ctx);
    }

    drawBackground() {
        // El cielo ya está en el CSS, pero dibujamos el pasto a los lados
        const ctx = this.ctx;
        const roadWidth = this.width * 0.55;
        const roadX = (this.width - roadWidth) / 2;

        // Pasto izquierdo y derecho
        ctx.fillStyle = '#66bb6a';
        ctx.fillRect(0, 0, roadX, this.height);
        ctx.fillRect(roadX + roadWidth, 0, this.width - (roadX + roadWidth), this.height);

        // Árboles simples (decoración)
        ctx.fillStyle = '#2e7d32';
        for (let i = 0; i < 12; i++) {
            const y = ((i * 140) - this.roadOffset * 0.7) % (this.height + 140) - 70;
            
            // Izquierda
            this.drawTree(ctx, roadX - 80, y);
            // Derecha
            this.drawTree(ctx, roadX + roadWidth + 80, y);
        }
    }

    drawTree(ctx, x, y) {
        // Tronco
        ctx.fillStyle = '#5d4037';
        ctx.fillRect(x - 6, y + 20, 12, 30);
        // Copa
        ctx.fillStyle = '#2e7d32';
        ctx.beginPath();
        ctx.arc(x, y + 10, 28, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#388e3c';
        ctx.beginPath();
        ctx.arc(x - 12, y + 5, 18, 0, Math.PI * 2);
        ctx.arc(x + 12, y + 5, 18, 0, Math.PI * 2);
        ctx.fill();
    }

    drawRoad() {
        const ctx = this.ctx;
        const roadWidth = this.width * 0.55;
        const roadX = (this.width - roadWidth) / 2;

        // Carretera
        ctx.fillStyle = '#424242';
        ctx.fillRect(roadX, 0, roadWidth, this.height);

        // Líneas laterales rosas
        ctx.strokeStyle = '#ff80ab';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(roadX, 0);
        ctx.lineTo(roadX, this.height);
        ctx.moveTo(roadX + roadWidth, 0);
        ctx.lineTo(roadX + roadWidth, this.height);
        ctx.stroke();

        // Líneas centrales blancas (se mueven)
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 7;
        ctx.setLineDash([50, 40]);
        ctx.lineDashOffset = -this.roadOffset;
        ctx.beginPath();
        ctx.moveTo(this.width / 2, 0);
        ctx.lineTo(this.width / 2, this.height);
        ctx.stroke();
        ctx.setLineDash([]);
    }
}
