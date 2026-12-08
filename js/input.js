export class InputHandler {
    constructor() {
        this.up = false;
        this.down = false;
        this.left = false;
        this.right = false;

        window.addEventListener('keydown', (e) => this.keyDown(e));
        window.addEventListener('keyup', (e) => this.keyUp(e));
    }

    keyDown(e) {
        switch (e.code) {
            case 'ArrowUp':
            case 'KeyW':
                this.up = true;
                break;
            case 'ArrowDown':
            case 'KeyS':
                this.down = true;
                break;
            case 'ArrowLeft':
            case 'KeyA':
                this.left = true;
                break;
            case 'ArrowRight':
            case 'KeyD':
                this.right = true;
                break;
        }
    }

    keyUp(e) {
        switch (e.code) {
            case 'ArrowUp':
            case 'KeyW':
                this.up = false;
                break;
            case 'ArrowDown':
            case 'KeyS':
                this.down = false;
                break;
            case 'ArrowLeft':
            case 'KeyA':
                this.left = false;
                break;
            case 'ArrowRight':
            case 'KeyD':
                this.right = false;
                break;
        }
    }
}
