
const {
  createGame,
  submitGuess,
  calculateScore
} = require('./game.js');


const tests = [];

function test(name, fn) {
  tests.push({ name, fn });
}

function assert(condition, message = 'Assertion failed') {
  if (!condition) {
    throw new Error(message);
  }
}


// Test 1: Game initialization
test('creates a game with 10 attempts', () => {

  const g = createGame(50);

  assert(
    g.attemptsRemaining === 10 &&
    g.status === 'playing'
  );

});


// Test 2: Invalid secret number
test('rejects invalid secret number', () => {

  let threw = false;

  try {
    createGame(0);
  } catch (e) {
    threw = true;
  }

  assert(threw);

});


// Test 3: Guess lower than secret
test('guess lower than secret gives low hint', () => {

  const g = createGame(50);

  assert(
    submitGuess(g, 25).type === 'low' &&
    g.attemptsRemaining === 9
  );

});


// Test 4: Guess higher than secret
test('guess higher than secret gives high hint', () => {

  const g = createGame(50);

  assert(
    submitGuess(g, 75).type === 'high' &&
    g.attemptsRemaining === 9
  );

});


// Test 5: Correct guess
test('correct guess ends game as won', () => {

  const g = createGame(42);

  assert(
    submitGuess(g, 42).type === 'correct' &&
    g.status === 'won'
  );

});


// Test 6: Duplicate guess
test('duplicate guess is rejected without using attempt', () => {

  const g = createGame(50);

  submitGuess(g, 20);

  const r = submitGuess(g, 20);

  assert(
    r.type === 'duplicate' &&
    g.attemptsRemaining === 9
  );

});


// Test 7: Invalid guesses
test('out-of-range and non-integer guesses rejected', () => {

  const g = createGame(50);

  assert(submitGuess(g, 0).type === 'invalid');
  assert(submitGuess(g, 101).type === 'invalid');
  assert(submitGuess(g, 2.5).type === 'invalid');

  assert(g.attemptsRemaining === 10);

});


// Test 8: Last attempt
test('game ends after the last wrong attempt', () => {

  const g = createGame(50, 2);

  submitGuess(g, 20);

  const r = submitGuess(g, 30);

  assert(
    r.type === 'lost' &&
    g.status === 'lost' &&
    g.attemptsRemaining === 0
  );

});


// Test 9: Game already ended
test('no guesses accepted after game ends', () => {

  const g = createGame(50, 1);

  submitGuess(g, 25);

  const r = submitGuess(g, 30);

  assert(r.type === 'ended');

});


// Test 10: Score
test('score calculation is 100 per remaining attempt and never negative', () => {

  const g = createGame(50);

  submitGuess(g, 50);

  assert(calculateScore(g) === 900);

  const lost = createGame(50, 1);

  submitGuess(lost, 25);

  assert(calculateScore(lost) === 0);

});


// ---------------- RUN TESTS ----------------

let failed = 0;

for (const t of tests) {

  try {

    t.fn();

    console.log('PASS: ' + t.name);

  } catch (e) {

    failed++;

    console.error(
      'FAIL: ' + t.name + ' — ' + e.message
    );

  }

}

console.log(
  `\n${tests.length - failed}/${tests.length} tests passed.`
);

if (failed) {
  process.exit(1);
}
