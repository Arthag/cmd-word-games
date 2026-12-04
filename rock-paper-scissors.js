const MOVES = ['rock', 'paper', 'scissors'];

// Each move beats exactly one other move.
const BEATS = {
  rock: 'scissors',
  paper: 'rock',
  scissors: 'paper',
};

function getComputerMove() {
  return MOVES[Math.floor(Math.random() * MOVES.length)];
}

function getResult(player, computer) {
  if (player === computer) return 'draw';
  return BEATS[player] === computer ? 'win' : 'lose';
}

const playerMove = (process.argv[2] || '').toLowerCase();

if (!MOVES.includes(playerMove)) {
  console.error(`Usage: node rock-paper-scissors.js <${MOVES.join('|')}>`);
  process.exit(1);
}

const computerMove = getComputerMove();
const result = getResult(playerMove, computerMove);

console.log(`You chose ${playerMove}. Computer played ${computerMove}`);
console.log(`You ${result}${result === 'draw' ? '...' : '!'}`);
