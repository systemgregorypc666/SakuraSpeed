import { Game } from './game.js';
import { translations } from './languages.js';

let currentLang = 'es';
let currentDifficulty = 'basic';

window.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const game = new Game(canvas);

    // Idiomas
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentLang = btn.dataset.lang;
            updateTexts();
        });
    });

    // Dificultad
    document.querySelectorAll('.diff-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.diff-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentDifficulty = btn.dataset.diff;
        });
    });

    function updateTexts() {
        const t = translations[currentLang];
        document.getElementById('text-difficulty').textContent = t.difficulty;
        document.getElementById('btn-basic').textContent = t.basic;
        document.getElementById('btn-advanced').textContent = t.advanced;
        document.getElementById('text-start').textContent = t.start;
        document.getElementById('text-controls').textContent = t.controls;
    }

    function startGame() {
        document.getElementById('start-screen').classList.add('hidden');
        document.getElementById('ui').classList.remove('hidden');
        game.start(currentDifficulty);
        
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
