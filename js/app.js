/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]

];

const resetBtnEl = document.querySelector('#reset');
resetBtnEl.addEventListener('click', init);

/*---------------------------- Variables (state) ----------------------------*/
let  board;
let turn;
let winner;
let tie;

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message')


/*-------------------------------- Functions --------------------------------*/
function init() {
    // console.log('initiated');
    board = ['', '', '', '', '', '', '', '', ''];
    turn = 'X';
    winner = false;
    tie = false;
    render();
}

init();

function render() {
    updateBoard();
    updateMessage();
}

function updateMessage() {
    if (!winner && !tie) {
        messageEl.textContent = `It's ${turn}'s turn!`;
    } else if (!winner && tie) {
        messageEl.textContent = "It's a tie!";
    } else {
        messageEl.textContent = `Congratulations ${turn}! You win!`;
    }
}

function handleClick(event) {
    const squareIndex = parseInt(event.target.id);
    if (board[squareIndex] === 'X' || board[squareIndex] === 'O' || winner) {
        return;
    }
    // console.log('Square index:', squareIndex);
    placePiece(squareIndex);
    checkForWinner();
    checkForTie();
    switchPlayerTurn();
    render();
}

function placePiece(index) {
    board[index] = turn;
    // console.log(board);
}

function checkForWinner() {
    winningCombos.forEach(function(combo) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            winner = true;
        }
    });
    // console.log('winner:', winner);
}

function checkForTie() {
    if (winner) return;
    tie = !board.includes('');
    // console.log('tie:', tie);
}

function switchPlayerTurn() {
    if (winner) return;
    turn = turn === 'X' ? 'O' : 'X';
    // console.log('turn:', turn);
}

/*----------------------------- Event Listeners -----------------------------*/
function updateBoard() {
    board.forEach(function(value, index) {
        squareEls[index].textContent = value;
    });
}

squareEls.forEach(function(square) {
    square.addEventListener('click', handleClick);
});


//1) Define the required variables used to track the state of the game.

//2) Store cached element references.

//3) Upon loading, the game state should be initialized, and a function should 
//   be called to render this game state.

//4) The state of the game should be rendered to the user.

//5) Define the required constants.

//6) Handle a player clicking a square with a `handleClick` function.

//7) Create Reset functionality.
