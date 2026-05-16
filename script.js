const game = document.getElementById('game');
const start = document.getElementById('startBtn');
let snake = [{ x: 2, y: 2 }];
let direction = { x: 1, y: 0 };
let gameInterval = null;
let food = null;

const map = [
	[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
	[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
];

function renderMap() {
	game.innerHTML = '';
	map.forEach((row, y) => {
		row.forEach((cell, x) => {
			const div = document.createElement('div');
			div.classList.add('cell');
			div.dataset.x = x;
			div.dataset.y = y;

			if (cell === 1) {
				div.classList.add('wall');
			}

			game.appendChild(div);
		});
	});
}

function getEmptyCells() {
	const empties = [];
	map.forEach((row, y) => {
		row.forEach((cell, x) => {
			if (
				cell === 0 &&
				!snake.some((segment) => segment.x === x && segment.y === y)
			) {
				empties.push({ x, y });
			}
		});
	});
	return empties;
}

function placeFood() {
	const empties = getEmptyCells();
	if (empties.length === 0) return;
	const randomIndex = Math.floor(Math.random() * empties.length);
	food = empties[randomIndex];
	drawFood();
}

function drawFood() {
	document.querySelectorAll('.food').forEach((f) => f.classList.remove('food'));
	if (!food) return;
	const selector = `[data-x="${food.x}"][data-y="${food.y}"]`;
	const cell = document.querySelector(selector);
	if (cell) cell.classList.add('food');
}

function drawSnake() {
	document
		.querySelectorAll('.snake')
		.forEach((s) => s.classList.remove('snake'));
	snake.forEach((segment) => {
		const selector = `[data-x="${segment.x}"][data-y="${segment.y}"]`;
		const cell = document.querySelector(selector);
		if (cell) cell.classList.add('snake');
	});
}

function resetGame() {
	snake = [{ x: 2, y: 2 }];
	direction = { x: 1, y: 0 };
	food = null;
	if (gameInterval) {
		clearInterval(gameInterval);
		gameInterval = null;
	}
}

function moveSnake() {
	const head = {
		x: snake[0].x + direction.x,
		y: snake[0].y + direction.y,
	};

	if (
		map[head.y][head.x] === 1 ||
		snake.some((segment) => segment.x === head.x && segment.y === head.y)
	) {
		alert('Game Over!');
		clearInterval(gameInterval);
		gameInterval = null;
		return;
	}

	snake.unshift(head);

	if (food && head.x === food.x && head.y === food.y) {
		placeFood();
	} else {
		snake.pop();
	}

	drawSnake();
	drawFood();
}

start.addEventListener('click', () => {
	if (gameInterval) return;
	resetGame();
	renderMap();
	placeFood();
	drawSnake();
	gameInterval = setInterval(moveSnake, 200);
});

window.addEventListener('keydown', (e) => {
	switch (e.key) {
		case 'ArrowUp':
			if (direction.y === 1) break;
			direction = { x: 0, y: -1 };
			break;
		case 'ArrowDown':
			if (direction.y === -1) break;
			direction = { x: 0, y: 1 };
			break;
		case 'ArrowLeft':
			if (direction.x === 1) break;
			direction = { x: -1, y: 0 };
			break;
		case 'ArrowRight':
			if (direction.x === -1) break;
			direction = { x: 1, y: 0 };
			break;
	}
});
