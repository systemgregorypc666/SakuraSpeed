export class Car {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 58;
        this.height = 105;
        this.speed = 0;
        this.baseMaxSpeed = 460;
        this.maxSpeed = 460;
        this.acceleration = 300;
        this.friction = 150;
        this.turnSpeed = 290;
        this.angle = 0;
        this.boostPoints = 0;
    }

    resetPosition(w, h) {
        this.x = w / 2;
        this.y = h - 190;
    }

    update(input, dt) {
        // Aceleración con boost
        const accel = this.acceleration + (this.boostPoints * 25);

        if (input.up) {
            this.speed += accel * dt;
        } else if (input.down) {
            this.speed -= accel * 1.7 * dt;
        } else {
            if (this.speed > 0) {
                this.speed -= this.friction * dt;
                if (this.speed < 0) this.speed = 0;
            }
        }

        this.maxSpeed = this.baseMaxSpeed + (this.boostPoints * 18);
        this.speed = Math.max(0, Math.min(this.speed, this.maxSpeed));

        if (this.speed > 30) {
            if (input.left) {
                this.x -= this.turnSpeed * dt * (0.45 + this.speed / this.maxSpeed);
                this.angle = -0.13;
            } else if (input.right) {
                this.x += this.turnSpeed * dt * (0.45 + this.speed / this.maxSpeed);
                this.angle = 0.13;
            } else {
                this.angle *= 0.82;
            }
        } else {
            this.angle *= 0.82;
        }
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        // Sombra
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(0, this.height/2 - 4, this.width/2 + 8, 14, 0, 0, Math.PI*2);
        ctx.fill();

        // Cuerpo
        ctx.fillStyle = '#ff80ab';
        ctx.beginPath();
        ctx.roundRect(-this.width/2, -this.height/2, this.width, this.height, 12);
        ctx.fill();

        // Franja
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(-this.width/2, -10, this.width, 9);

        // Cabina
        ctx.fillStyle = '#f8bbd0';
        ctx.beginPath();
        ctx.roundRect(-this.width/2 + 7, -this.height/2 + 16, this.width - 14, 42, 9);
        ctx.fill();

        // Ventana
        ctx.fillStyle = '#81d4fa';
        ctx.beginPath();
        ctx.roundRect(-this.width/2 + 11, -this.height/2 + 20, this.width - 22, 30, 7);
        ctx.fill();

        // ===== CHICA ANIME =====
        // Cabeza
        ctx.fillStyle = '#ffe0b2';
        ctx.beginPath();
        ctx.arc(0, -this.height/2 + 38, 13, 0, Math.PI*2);
        ctx.fill();

        // Pelo
        ctx.fillStyle = '#6d4c41';
        ctx.beginPath();
        ctx.arc(0, -this.height/2 + 33, 15, Math.PI, Math.PI*2);
        ctx.fill();
        ctx.fillRect(-15, -this.height/2 + 33, 30, 10);

        // Ojos
        ctx.fillStyle = '#000';
        ctx.beginPath();
        ctx.arc(-5, -this.height/2 + 38, 2.2, 0, Math.PI*2);
        ctx.arc(5, -this.height/2 + 38, 2.2, 0, Math.PI*2);
        ctx.fill();

        // Brillo ojos
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(-4, -this.height/2 + 37, 0.9, 0, Math.PI*2);
        ctx.arc(6, -this.height/2 + 37, 0.9, 0, Math.PI*2);
        ctx.fill();

        // ===== Luces =====
        ctx.fillStyle = '#fff9c4';
        ctx.beginPath();
        ctx.roundRect(-this.width/2 + 6, this.height/2 - 24, 15, 13, 4);
        ctx.roundRect(this.width/2 - 21, this.height/2 - 24, 15, 13, 4);
        ctx.fill();

        ctx.fillStyle = '#ef5350';
        ctx.fillRect(-this.width/2 + 6, -this.height/2 + 6, 13, 9);
        ctx.fillRect(this.width/2 - 19, -this.height/2 + 6, 13, 9);

        ctx.restore();
    }
}
