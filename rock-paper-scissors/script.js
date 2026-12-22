const emoji = { rock: "✊", paper: "✋", scissors: "✌️" };
const beats = { rock: "scissors", paper: "rock", scissors: "paper" };
const options = Object.keys(beats);

let playerScore = 0;
let computerScore = 0;

const playerScoreEl = document.getElementById("player-score");
const computerScoreEl = document.getElementById("computer-score");
const resultEl = document.getElementById("result");

function getComputerChoice() {
  return options[Math.floor(Math.random() * options.length)];
}

function playRound(player) {
  const computer = getComputerChoice();
  let outcome, text;

  if (player === computer) {
    outcome = "draw";
    text = "It's a draw!";
  } else if (beats[player] === computer) {
    outcome = "win";
    playerScore++;
    text = "You win!";
  } else {
    outcome = "lose";
    computerScore++;
    text = "You lose!";
  }

  playerScoreEl.textContent = playerScore;
  computerScoreEl.textContent = computerScore;
  resultEl.className = outcome;
  resultEl.innerHTML = `${emoji[player]} vs ${emoji[computer]}<br>${text}`;
}

document.querySelectorAll("[data-choice]").forEach(btn => {
  btn.addEventListener("click", () => playRound(btn.dataset.choice));
});

document.getElementById("reset").addEventListener("click", () => {
  playerScore = computerScore = 0;
  playerScoreEl.textContent = 0;
  computerScoreEl.textContent = 0;
  resultEl.className = "";
  resultEl.textContent = "Make your move!";
});
