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
        this.car = new Car(this.width / 2, this.height - 150);
        this.isRunning = true;
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    loop(timestamp) {
        if (!this.isRunning) return;

        const deltaTime = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        this.update(deltaTime);
        this.draw();

        requestAnimationFrame((t) => this.loop(t));
    }

    update(dt) {
        this.car.update(this.input, dt);
        // Actualizar UI
        document.getElementById('speed').textContent = `${Math.round(this.car.speed * 3.6)} km/h`;
    }

    draw() {
        // Limpiar (el fondo ya está en CSS, pero por si acaso)
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Dibujar carretera simple
        this.drawRoad();

        // Dibujar el auto
        this.car.draw(this.ctx);
    }

    drawRoad() {
        const ctx = this.ctx;
        const roadWidth = this.width * 0.6;
        const roadX = (this.width - roadWidth) / 2;

        // Carretera
        ctx.fillStyle = '#444';
        ctx.fillRect(roadX, 0, roadWidth, this.height);

        // Líneas centrales
        ctx.strokeStyle = '#fff';
        ctx.setLineDash([40, 30]);
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(this.width / 2, 0);
        ctx.lineTo(this.width / 2, this.height);
        ctx.stroke();
        ctx.setLineDash([]);

        // Bordes de la carretera
        ctx.strokeStyle = '#ff80ab';
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.moveTo(roadX, 0);
        ctx.lineTo(roadX, this.height);
        ctx.moveTo(roadX + roadWidth, 0);
        ctx.lineTo(roadX + roadWidth, this.height);
        ctx.stroke();
    }
}
