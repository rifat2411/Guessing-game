let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;

const guessInput = document.getElementById('guessInput');
const guessBtn = document.getElementById('guessBtn');
const message = document.getElementById('message');
const attemptsDisplay = document.getElementById('attempts');
const resetBtn = document.getElementById('resetBtn');

guessBtn.addEventListener('click', () => {
    const userGuess = Number(guessInput.value);
    attempts++;
    attemptsDisplay.textContent = attempts;

    if (userGuess === randomNumber) {
        message.textContent = `🎉 Correct! It was ${randomNumber}.`;
        message.style.color = "#98c379";
        endGame();
    } else if (userGuess > randomNumber) {
        message.textContent = "Too high! Try again.";
        message.style.color = "#e06c75";
    } else {
        message.textContent = "Too low! Try again.";
        message.style.color = "#e06c75";
    }
    guessInput.value = '';
});

function endGame() {
    guessBtn.classList.add('hidden');
    resetBtn.classList.remove('hidden');
}

resetBtn.addEventListener('click', () => {
    randomNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    attemptsDisplay.textContent = attempts;
    message.textContent = '';
    guessBtn.classList.remove('hidden');
    resetBtn.classList.add('hidden');
});