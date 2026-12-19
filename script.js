
const Gameboard = (() => {
  const board = ["", "", "", "", "", "", "", "", ""];

  function getBoard() {
    return board;
  }

  function placeMark(index, mark) {
  if (board[index] !== "") {
    return false;
  }

  board[index] = mark;
  return true;
}
function reset() {
  board.fill("");
}
  

  return {
    getBoard,
    placeMark,
    reset
  };
})();

const Players = (() => {
  const playerOne = {
    name: "Player 1",
    mark: "X"
  };

  const playerTwo = {
    name: "Player 2",
    mark: "O"
  };

  return {
    playerOne,
    playerTwo
  };
})();

const GameController = (() => {
  let currentPlayer = Players.playerOne;
  let gameOver = false;
  function getGameOver() {
  return gameOver;
}
  function restartGame() {
  Gameboard.reset();
  currentPlayer = Players.playerOne;
  gameOver = false;
}
  const winningCombinations = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];
    function getWinningCombination() {
  const board = Gameboard.getBoard();

  return winningCombinations.find(([a, b, c]) =>
    board[a] !== "" &&
    board[a] === board[b] &&
    board[b] === board[c]
  );
}
function checkWinner() {
  const board = Gameboard.getBoard();

  return winningCombinations.some((combination) => {
    const [a, b, c] = combination;

    return (
      board[a] !== "" &&
      board[a] === board[b] &&
      board[b] === board[c]
    );
  });
}

  function getCurrentPlayer() {
    return currentPlayer;
  }

  function switchPlayer() {
    if (currentPlayer === Players.playerOne) {
      currentPlayer = Players.playerTwo;
    } else {
      currentPlayer = Players.playerOne;
    }
  }
function playRound(index) {
  if (gameOver) {
    return "Game over! Please restart the game.";
  }

  const successfulMove = Gameboard.placeMark(index, currentPlayer.mark);

  if (!successfulMove) {
    return;
  }

  if (checkWinner()) {
    gameOver = true;
    return `${currentPlayer.name} wins! Game over.`;
  }

  if (Gameboard.getBoard().every((square) => square !== "")) {
    gameOver = true;
    return "It's a draw! Game over.";
  }

  switchPlayer();
 
}

  return {
    getCurrentPlayer,
    getGameOver,
    switchPlayer,
    playRound,
    checkWinner,
    restartGame,
    getWinningCombination
  };
})();
const DisplayController = (() => {
  const squares = document.querySelectorAll(".square");
    const status = document.querySelector("#status");
    const restartButton = document.querySelector("#restart");
 
function render() {
  const board = Gameboard.getBoard();

  squares.forEach((square, index) => {
    square.textContent = board[index];

    square.classList.remove("x-mark", "o-mark");

    if (board[index] === "X") {
      square.classList.add("x-mark");
    } else if (board[index] === "O") {
      square.classList.add("o-mark");
    }
  });

  const winningCombination = GameController.getWinningCombination();

  squares.forEach((square, index) => {
    square.classList.remove("winner");

    if (winningCombination && winningCombination.includes(index)) {
      square.classList.add("winner");
    }
  });
  const gameIsOver = GameController.getGameOver();
document.querySelector(".gameboard").classList.toggle("game-over", gameIsOver);
}



restartButton.addEventListener("click", () => {
  GameController.restartGame();
  render();
});
  const currentPlayer = GameController.getCurrentPlayer();

  status.textContent =
    `${currentPlayer.name}'s turn (${currentPlayer.mark})`;


  function handleClick(index) {
  const result = GameController.playRound(index);
  render();

  if (result) {
    status.textContent = result;
  }
}

  squares.forEach((square, index) => {
    square.addEventListener("click", () => handleClick(index));
  });

  return {
    render
  };
})();

