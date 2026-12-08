export class Car {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 50;
        this.height = 90;
        this.speed = 0;
        this.maxSpeed = 420;      // px/s
        this.acceleration = 280;
        this.friction = 120;
        this.turnSpeed = 220;
    }

    resetPosition(canvasWidth, canvasHeight) {
        this.x = canvasWidth / 2;
        this.y = canvasHeight - 150;
    }

    update(input, dt) {
        // Acelerar / Frenar
        if (input.up) {
            this.speed += this.acceleration * dt;
        } else if (input.down) {
            this.speed -= this.acceleration * 1.5 * dt;
        } else {
            // Fricción
            if (this.speed > 0) {
                this.speed -= this.friction * dt;
                if (this.speed < 0) this.speed = 0;
            }
        }

        // Límites de velocidad
        this.speed = Math.max(0, Math.min(this.speed, this.maxSpeed));

        // Girar solo si hay velocidad
        if (this.speed > 20) {
            if (input.left) this.x -= this.turnSpeed * dt * (this.speed / this.maxSpeed + 0.3);
            if (input.right) this.x += this.turnSpeed * dt * (this.speed / this.maxSpeed + 0.3);
        }

        // Mover hacia arriba según velocidad
        this.y -= this.speed * dt * 0.4;

        // Si se sale mucho por arriba, lo reseteamos (efecto infinito simple)
        if (this.y < -100) {
            this.y = this.y + 900;
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);

        // Cuerpo del auto (rosa anime)
        ctx.fillStyle = '#ff80ab';
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);

        // Techo
        ctx.fillStyle = '#f8bbd0';
        ctx.fillRect(-this.width / 2 + 8, -this.height / 2 + 15, this.width - 16, 30);

        // Ventanas
        ctx.fillStyle = '#81d4fa';
        ctx.fillRect(-this.width / 2 + 12, -this.height / 2 + 18, this.width - 24, 22);

        // Luces
        ctx.fillStyle = '#fff9c4';
        ctx.fillRect(-this.width / 2 + 5, this.height / 2 - 18, 12, 10);
        ctx.fillRect(this.width / 2 - 17, this.height / 2 - 18, 12, 10);

        ctx.restore();
    }
}
