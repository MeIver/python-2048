class Game2048 {
    constructor() {
        this.board = document.getElementById('game-board');
        this.scoreElement = document.getElementById('score');
        this.gameOverOverlay = document.getElementById('game-over');
        this.winOverlay = document.getElementById('win-overlay');
        this.setupEventListeners();
        this.init();
    }

    init() {
        fetch('/new_game')
            .then(response => response.json())
            .then(data => {
                this.renderBoard(data.matrix);
                this.updateScore(data.score);
                this.hideOverlays();
            });
    }

    setupEventListeners() {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        document.getElementById('new-game-btn').addEventListener('click', () => this.init());
        document.getElementById('restart-btn').addEventListener('click', () => this.init());
        document.getElementById('new-game-win-btn').addEventListener('click', () => this.init());
        document.getElementById('continue-btn').addEventListener('click', () => this.hideOverlays());
        document.getElementById('back-btn').addEventListener('click', () => this.undo());
    }

    handleKeyPress(e) {
        const keyMap = {
            'ArrowUp': 'w', 'ArrowDown': 's', 'ArrowLeft': 'a', 'ArrowRight': 'd',
            'w': 'w', 'W': 'w',
            's': 's', 'S': 's',
            'a': 'a', 'A': 'a',
            'd': 'd', 'D': 'd'
        };

        if (keyMap[e.key]) {
            e.preventDefault();
            this.move(keyMap[e.key]);
        } else if (e.key === 'b' || e.key === 'B') {
            e.preventDefault();
            this.undo();
        }
    }

    move(direction) {
        fetch(`/move/${direction}`)
            .then(response => response.json())
            .then(data => {
                this.renderBoard(data.matrix);
                this.updateScore(data.score);
                
                if (data.win && !this.winShown) {
                    this.showWin();
                    this.winShown = true;
                }
                
                if (data.game_over) {
                    this.showGameOver();
                }
            });
    }

    undo() {
        fetch('/back')
            .then(response => response.json())
            .then(data => {
                this.renderBoard(data.matrix);
                this.updateScore(data.score);
                this.hideOverlays();
            });
    }

    renderBoard(matrix) {
        this.board.innerHTML = '';
        matrix.forEach((value, index) => {
            const tile = document.createElement('div');
            tile.className = `tile tile-${value > 2048 ? 'super' : value}`;
            tile.textContent = value === 0 ? '' : value;
            this.board.appendChild(tile);
        });
    }

    updateScore(score) {
        this.scoreElement.textContent = score;
    }

    showGameOver() {
        this.gameOverOverlay.classList.remove('hidden');
    }

    showWin() {
        this.winOverlay.classList.remove('hidden');
    }

    hideOverlays() {
        this.gameOverOverlay.classList.add('hidden');
        this.winOverlay.classList.add('hidden');
        this.winShown = false;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Game2048();
});
