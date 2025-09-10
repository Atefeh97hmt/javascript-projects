let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

function checkGuess() {
  const guess = parseInt(document.getElementById('guessInput').value);
  const message = document.getElementById('message');
  attempts++;

  if(guess === randomNumber) {
    message.textContent = `🎉 Correct! You guessed in ${attempts} attempts.`;
    randomNumber = Math.floor(Math.random() * 100) + 1; // ریست بازی
    attempts = 0;
  } else if(guess < randomNumber) {
    message.textContent = "📈 Too low!";
  } else {
    message.textContent = "📉 Too high!";
  }
}
