let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const guess = Number(document.getElementById("guessInput").value);
  const message = document.getElementById("message");
  const attemptsDisplay = document.getElementById("attempts");

  if (!guess) {
    message.textContent = "Please enter a number!";
    return;
  }

  attempts++;
  
  if (guess === randomNumber) {
    message.textContent = `🎉 Correct! The number was ${randomNumber}.`;
    attemptsDisplay.textContent = `You guessed it in ${attempts} attempts.`;
    document.getElementById("restartBtn").style.display = "block";
  } else if (guess < randomNumber) {
    message.textContent = "Too low! Try again.";
  } else {
    message.textContent = "Too high! Try again.";
  }

  document.getElementById("guessInput").value = "";
}

function restartGame() {
  randomNumber = Math.floor(Math.random() * 100) + 1;
  attempts = 0;
  document.getElementById("message").textContent = "";
  document.getElementById("attempts").textContent = "";
  document.getElementById("restartBtn").style.display = "none";
}
