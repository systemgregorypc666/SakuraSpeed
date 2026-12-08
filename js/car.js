export class Car {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 56;
        this.height = 100;
        this.speed = 0;
        this.maxSpeed = 480;
        this.acceleration = 320;
        this.friction = 140;
        this.turnSpeed = 280;
        this.angle = 0; // pequeña inclinación al girar
    }

    resetPosition(canvasWidth, canvasHeight) {
        this.x = canvasWidth / 2;
        this.y = canvasHeight - 180;
    }

    update(input, dt) {
        // Acelerar / Frenar
        if (input.up) {
            this.speed += this.acceleration * dt;
        } else if (input.down) {
            this.speed -= this.acceleration * 1.8 * dt;
        } else {
            if (this.speed > 0) {
                this.speed -= this.friction * dt;
                if (this.speed < 0) this.speed = 0;
            }
        }

        this.speed = Math.max(0, Math.min(this.speed, this.maxSpeed));

        // Girar
        if (this.speed > 30) {
            if (input.left) {
                this.x -= this.turnSpeed * dt * (0.4 + this.speed / this.maxSpeed);
                this.angle = -0.12;
            } else if (input.right) {
                this.x += this.turnSpeed * dt * (0.4 + this.speed / this.maxSpeed);
                this.angle = 0.12;
            } else {
                this.angle *= 0.85; // vuelve al centro suavemente
            }
        } else {
            this.angle *= 0.85;
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.beginPath();
        ctx.ellipse(0, this.height/2 - 5, this.width/2 + 6, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cuerpo principal (rosa sakura)
        ctx.fillStyle = '#ff80ab';
        ctx.beginPath();
        ctx.roundRect(-this.width/2, -this.height/2, this.width, this.height, 10);
        ctx.fill();

        // Techo / cabina
        ctx.fillStyle = '#f8bbd0';
        ctx.beginPath();
        ctx.roundRect(-this.width/2 + 8, -this.height/2 + 18, this.width - 16, 36, 8);
        ctx.fill();

        // Ventana
        ctx.fillStyle = '#81d4fa';
        ctx.beginPath();
        ctx.roundRect(-this.width/2 + 12, -this.height/2 + 22, this.width - 24, 26, 6);
        ctx.fill();

        // Franja blanca
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-this.width/2, -8, this.width, 8);

        // Luces delanteras
        ctx.fillStyle = '#fff9c4';
        ctx.beginPath();
        ctx.roundRect(-this.width/2 + 6, this.height/2 - 22, 14, 12, 4);
        ctx.roundRect(this.width/2 - 20, this.height/2 - 22, 14, 12, 4);
        ctx.fill();

        // Luces traseras
        ctx.fillStyle = '#ef5350';
        ctx.fillRect(-this.width/2 + 6, -this.height/2 + 6, 12, 8);
        ctx.fillRect(this.width/2 - 18, -this.height/2 + 6, 12, 8);

        ctx.restore();
    }
}
