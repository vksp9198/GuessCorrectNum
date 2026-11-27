
/* Number Quest game logic and UI.
   Core logic is exported for Node tests. */

(function (root) {

  // ---------------- GAME LOGIC ----------------

  function createGame(secretNumber, maxAttempts = 10) {

    if (
      !Number.isInteger(secretNumber) ||
      secretNumber < 1 ||
      secretNumber > 100
    ) {
      throw new Error(
        'Secret number must be an integer from 1 to 100.'
      );
    }

    if (
      !Number.isInteger(maxAttempts) ||
      maxAttempts < 1
    ) {
      throw new Error(
        'Attempts must be a positive integer.'
      );
    }

    return {
      secretNumber,
      maxAttempts,
      attemptsRemaining: maxAttempts,
      guesses: [],
      status: 'playing'
    };
  }


  function submitGuess(game, guess) {

    if (game.status !== 'playing') {
      return {
        accepted: false,
        message: 'The game has ended. Start a new game.',
        type: 'ended'
      };
    }

    if (
      !Number.isInteger(guess) ||
      guess < 1 ||
      guess > 100
    ) {
      return {
        accepted: false,
        message: 'Enter a whole number between 1 and 100.',
        type: 'invalid'
      };
    }

    if (game.guesses.includes(guess)) {
      return {
        accepted: false,
        message: 'You already guessed that number. Try another.',
        type: 'duplicate'
      };
    }

    game.guesses.push(guess);
    game.attemptsRemaining--;

    if (guess === game.secretNumber) {
      game.status = 'won';

      return {
        accepted: true,
        type: 'correct',
        message: 'Correct! You found the secret number!'
      };
    }

    if (game.attemptsRemaining === 0) {
      game.status = 'lost';

      return {
        accepted: true,
        type: 'lost',
        message: `Game over! The secret number was ${game.secretNumber}.`
      };
    }

    return {
      accepted: true,
      type: guess < game.secretNumber ? 'low' : 'high',
      message:
        guess < game.secretNumber
          ? 'Too low! Try a higher number.'
          : 'Too high! Try a lower number.'
    };
  }


  function calculateScore(game) {
    return game.status === 'won'
      ? game.attemptsRemaining * 100
      : 0;
  }


  // Export core logic for Node.js testing
  const api = {
    createGame,
    submitGuess,
    calculateScore
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }


  // ---------------- UI LOGIC ----------------

  if (typeof document === 'undefined') return;

  let game = createGame(
    Math.floor(Math.random() * 100) + 1
  );

  const $ = id => document.getElementById(id);

  const form = $('guessForm');
  const input = $('guessInput');
  const feedback = $('feedback');
  const list = $('guessList');
  const attempts = $('attempts');
  const badge = $('remainingBadge');
  const progress = $('progressFill');
  const count = $('guessCount');
  const submit = $('submitButton');
  const resultCard = $('resultCard');
  const gameCard = document.querySelector('.game-card');

  const resultSymbol = $('resultSymbol');
  const resultTitle = $('resultTitle');
  const resultMessage = $('resultMessage');
  const secretNumber = $('secretNumber');
  const scoreLine = $('scoreLine');


  function setFeedback(message, type = '') {
    feedback.textContent = message;
    feedback.className = 'feedback' + (type ? ' ' + type : '');
  }


  function update() {

    attempts.textContent = game.attemptsRemaining;
    badge.textContent = game.attemptsRemaining;

    progress.style.width =
      (game.attemptsRemaining / game.maxAttempts * 100) + '%';

    count.textContent =
      `${game.guesses.length} ${
        game.guesses.length === 1 ? 'guess' : 'guesses'
      }`;

    list.innerHTML = '';

    if (!game.guesses.length) {
      list.innerHTML =
        '<span class="empty-guesses">Your guesses will appear here</span>';
      return;
    }

    game.guesses.forEach(g => {

      const chip = document.createElement('span');

      chip.className =
        'guess-chip ' +
        (g === game.secretNumber
          ? 'correct'
          : g < game.secretNumber
            ? 'low'
            : 'high');

      chip.textContent = g;

      list.appendChild(chip);

    });

  }


  function finish(type) {

    gameCard.classList.add('hidden');
    resultCard.classList.remove('hidden');

    if (type === 'won') {

      resultSymbol.textContent = '🎉';
      resultTitle.textContent = 'You did it!';

      resultMessage.textContent =
        `You found the number in ${game.guesses.length} ${
          game.guesses.length === 1 ? 'guess' : 'guesses'
        }!`;

      scoreLine.textContent =
        `Score: ${calculateScore(game)} points`;

      resultCard.style.borderColor = '#258a68';

    } else {

      resultSymbol.textContent = '😢';
      resultTitle.textContent = 'Game over';

      resultMessage.textContent =
        'Better luck next time!';

      scoreLine.textContent =
        'Try again and beat your score.';

      resultCard.style.borderColor = '#91415c';

    }

    secretNumber.textContent = game.secretNumber;

  }


  function newGame() {

    game = createGame(
      Math.floor(Math.random() * 100) + 1
    );

    gameCard.classList.remove('hidden');
    resultCard.classList.add('hidden');

    input.value = '';
    input.disabled = false;
    submit.disabled = false;

    setFeedback('Your first guess is waiting! ✨');

    update();

    input.focus();

  }


  // Submit guess
  form.addEventListener('submit', e => {

    e.preventDefault();

    const raw = input.value.trim();

    if (raw === '') {
      setFeedback('Please enter a number first.', 'warn');
      input.focus();
      return;
    }

    const guess = Number(raw);

    const outcome = submitGuess(game, guess);

    if (!outcome.accepted) {
      setFeedback(outcome.message, 'warn');
      input.focus();
      return;
    }

    setFeedback(
      outcome.message,
      outcome.type === 'correct'
        ? 'good'
        : outcome.type === 'lost'
          ? 'bad'
          : ''
    );

    update();

    input.value = '';

    if (game.status === 'won' || game.status === 'lost') {

      finish(game.status);

      input.disabled = true;
      submit.disabled = true;

    } else {

      input.focus();

    }

  });


  // Reset / new game buttons
  $('resetButton').addEventListener('click', newGame);
  $('newGameButton').addEventListener('click', newGame);
  $('playAgainButton').addEventListener('click', newGame);


  // Help dialog
  const dialog = $('helpDialog');

  $('helpButton').addEventListener('click', () => {
    dialog.showModal();
  });

  $('closeHelp').addEventListener('click', () => {
    dialog.close();
  });

  $('gotItButton').addEventListener('click', () => {
    dialog.close();
  });


  update();

})(typeof globalThis !== 'undefined' ? globalThis : this);
