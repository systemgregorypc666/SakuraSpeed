import { Game } from './game.js';

window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const game = new Game(canvas);

    // Empezar con espacio o clic
    function startGame() {
        document.getElementById('start-screen').classList.add('hidden');
        game.start();
        window.removeEventListener('keydown', onKey);
        canvas.removeEventListener('click', startGame);
    }

    function onKey(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            startGame();
        }
    }

    window.addEventListener('keydown', onKey);
    canvas.addEventListener('click', startGame);
});
