let boxes = document.querySelectorAll(".box");
let resetButton = document.getElementById("reset");
let winnerDisplay = document.getElementById("winner");

let firstPlayer = true;
let count = 0;

const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const enableBoxes = () => {
  boxes.forEach((box) => {
    box.textContent = "";
    box.disabled = false;
    box.style.backgroundColor = "";
  });
};

const disableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

const resetGame = () => {
  firstPlayer = true;
  count = 0;
  enableBoxes();
  winnerDisplay.textContent = "";
};

// click logic
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (box.textContent === "") {
      box.textContent = firstPlayer ? "X" : "O";
      firstPlayer = !firstPlayer;
      box.disabled = true;
      count++;

      checkWin();
    }
  });
});

const checkWin = () => {
  for (let [a, b, c] of winpatterns) {
    if (
      boxes[a].textContent !== "" &&
      boxes[a].textContent === boxes[b].textContent &&
      boxes[b].textContent === boxes[c].textContent
    ) {
      winnerDisplay.textContent = "Winner: " + boxes[a].textContent;

      boxes[a].style.backgroundColor = "green";
      boxes[b].style.backgroundColor = "green";
      boxes[c].style.backgroundColor = "green";

      disableBoxes();
      return;
    }
  }

  // draw condition
  if (count === 9) {
    winnerDisplay.textContent = "It's a Draw!";
    disableBoxes();
  }
};

// reset button
resetButton.addEventListener("click", resetGame);
