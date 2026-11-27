# GuessCorrectNum

# 🎯 Number Quest — Number Guessing Game

A modern, responsive Number Guessing Game built using HTML, CSS and JavaScript. The player must guess a randomly generated number between 1 and 100 within 10 attempts.

---

## 🚀 Features

- 🎲 Random number generation (1–100)
- 🔟 10 attempts per game
- ⬆️ Higher / Lower hints
- 📊 Attempts remaining tracker
- 📈 Progress bar
- 📝 Previous guesses displayed as chips
- 🚫 Input validation
- 🔁 Reset and Play Again options
- 🏆 Score calculation
- 📱 Responsive mobile-friendly UI
- ⌨️ Enter key support
- 🧪 Automated test cases

---

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js (for running automated tests)

---

## 📂 Project Structure

```text
number-guessing-game/
│
├── index.html    # Game structure
├── styles.css    # UI and responsive design
├── game.js       # Game logic
├── tests.js      # Automated test cases
└── README.md     # Project documentation
```

---

## 🎮 How to Play

1. Start a new game.
2. Enter a number between 1 and 100.
3. Click Submit or press Enter.
4. Receive a hint:
   - Too low → Try a higher number.
   - Too high → Try a lower number.
5. Find the correct number before your attempts run out.
6. Win and earn points based on remaining attempts.

---

## 🧮 Scoring System

The score is calculated using the remaining attempts.

```javascript
Score = Remaining Attempts × 100
```

| Remaining Attempts | Score |
|-------------------|------:|
| 10 | 1000 |
| 9 | 900 |
| 8 | 800 |
| 5 | 500 |
| 1 | 100 |
| Lost | 0 |

---

## ▶️ Run the Game

### Method 1: Browser

1. Download or clone the repository.
2. Open the project folder.
3. Open `index.html` in your browser.

### Method 2: VS Code

1. Open the project in VS Code.
2. Open `index.html`.
3. Use Live Server to run the game.

---

## 🧪 Run Automated Tests

This project includes automated tests for the core game logic.

### Requirements

Install Node.js if it is not already installed.

### Execute tests

Open a terminal inside the project folder:

```bash
node tests.js
```

### Expected Output

```text
PASS: creates a game with 10 attempts
PASS: rejects invalid secret number
PASS: guess lower than secret gives low hint
PASS: guess higher than secret gives high hint
PASS: correct guess ends game as won
PASS: duplicate guess is rejected without using attempt
PASS: out-of-range and non-integer guesses rejected
PASS: game ends after the last wrong attempt
PASS: no guesses accepted after game ends
PASS: score calculation is 100 per remaining attempt and never negative

10/10 tests passed.
```

---

## 🧩 Game Logic

The game follows a simple flow:

1. Generate a random number.
2. Accept player input.
3. Validate the guess.
4. Compare the guess with the secret number.
5. Display Higher or Lower feedback.
6. Update attempts.
7. End the game when the player wins or runs out of attempts.

---

## 🔒 Validation Rules

- Numbers must be between 1 and 100.
- Only whole numbers are accepted.
- Duplicate guesses are not accepted.
- Guesses are not accepted after the game ends.
- Invalid guesses do not consume attempts.

---

## 📌 Future Improvements

- Difficulty selection
- Leaderboard
- Sound effects
- Multiplayer mode
- Countdown timer
- Backend integration
- User profiles
- Dark / light mode

---

## 👨‍💻 Author

Developed as a web development project using HTML, CSS and JavaScript.

---

## 📜 License

This project is open-source and available for educational purposes.
