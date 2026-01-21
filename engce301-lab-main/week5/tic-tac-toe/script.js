const X_IMAGE_URL = 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/1083533/x.png';
const O_IMAGE_URL = 'https://s3-us-west-2.amazonaws.com/s.cdpn.io/1083533/circle.png';

let currentPlayer = 'X';
let board = Array(9).fill(null);
let gameOver = false;

const statusText = document.getElementById('status');
const boxes = document.querySelectorAll('#grid div');

const winningPatterns = [
  [0,1,2], [3,4,5], [6,7,8],
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]
];

function handleClick(event) {
  const box = event.currentTarget;
  const index = box.dataset.index;

  if (board[index] || gameOver) return;

  board[index] = currentPlayer;

  const img = document.createElement('img');
  img.src = currentPlayer === 'X' ? X_IMAGE_URL : O_IMAGE_URL;
  box.appendChild(img);

  if (checkWinner()) {
    statusText.textContent = `Winner: ${currentPlayer}`;
    gameOver = true;
    return;
  }

  if (!board.includes(null)) {
    statusText.textContent = 'Draw!';
    gameOver = true;
    return;
  }

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  statusText.textContent = `Turn: ${currentPlayer}`;
}

function checkWinner() {
  return winningPatterns.some(pattern =>
    pattern.every(index => board[index] === currentPlayer)
  );
}

function resetGame() {
  board.fill(null);
  gameOver = false;
  currentPlayer = 'X';
  statusText.textContent = 'Turn: X';

  boxes.forEach(box => box.innerHTML = '');
}

boxes.forEach(box => {
  box.addEventListener('click', handleClick);
});
