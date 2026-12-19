class Anagram {
  constructor(userWord, userHint) {
    this.word = userWord.trim().toLowerCase();
    this.hint = userHint;
    this.scrambled = this.scrambleWord(this.word);
    this.numOfGuesses = 0;
    this.bestLetters = Array.from({ length: this.word.length }, () => "_");
  }

  removeLetterAtIndex(word, index) {
    const firstHalf = word.substring(0, index);
    const secondHalf = word.substring(index + 1);
    return firstHalf + secondHalf;
  }

  scrambleWord(rightWord) {
    let wordToScramble = rightWord;
    let scrambled = "";
    const length = rightWord.length;
    for (let i = 0; i < length; i++) {
      let random = Math.floor(Math.random() * wordToScramble.length);
      let letter = wordToScramble.charAt(random);
      wordToScramble = this.removeLetterAtIndex(wordToScramble, random);
      scrambled += letter;
    }
    return scrambled;
  }

  getWord() {
    return this.word;
  }

  getScrambled() {
    return this.scrambled;
  }

  help(rightWord, guess) {
    this.numOfGuesses++;
    const cleanWord = rightWord.trim().toLowerCase();
    const cleanGuess = guess.trim().toLowerCase();

    for (let i = 0; i < cleanWord.length; i++) {
      if (i < cleanGuess.length && cleanWord.charAt(i) === cleanGuess.charAt(i)) {
        this.bestLetters[i] = cleanGuess.charAt(i);
      }
    }

    let rightLetters = this.bestLetters.join(" ");
    if (rightLetters.length < 1) {
      rightLetters = "There are no letters in the right place.";
    }

    if (this.numOfGuesses === 3) {
      const hint = document.getElementById("choiceHint");
      const yeshint = document.getElementById("yesbtn");
      const nohint = document.getElementById("nobtn");
      if (hint) {
        hint.textContent = "Do you want a hint?";
      }
      if (yeshint) {
        yeshint.style.display = "inline-block";
        yeshint.disabled = false;
      }
      if (nohint) {
        nohint.style.display = "inline-block";
        nohint.disabled = false;
      }
    }
    return "PROGRESS: " + rightLetters;
  }
}

let anagram = null;

const introScreen = document.getElementById("introScreen");
const setUp = document.getElementById("setUp");
const gamePlay = document.getElementById("gamePlay");
const winScreen = document.getElementById("winScreen");
const winMessage = document.getElementById("winMessage");

const letsPlayBtn = document.getElementById("letsPlayBtn");
const playAgainWinBtn = document.getElementById("playAgainWin");
const restart = document.getElementById("restart");

const userWord = document.getElementById("userWord");
const userHint = document.getElementById("userHint");
const startButton = document.getElementById("startGame");
const guessButton = document.getElementById("guessButton");
const userInput = document.getElementById("guess");
const scrambled = document.getElementById("scrambledDisplay");
const status = document.getElementById("statusMessage");
const prog = document.getElementById("progress");

const hintDisplay = document.getElementById("choiceHint");
const yesBtn = document.getElementById("yesbtn");
const noBtn = document.getElementById("nobtn");

const guessesLeft = document.getElementById("guessesLeft");
const MAX_GUESSES = 5;

function showScreen(activeScreen) {
  [introScreen, setUp, gamePlay, winScreen].forEach((screen) => {
    if (screen) {
      screen.classList.add("hidden");
    }
  });
  if (activeScreen) {
    activeScreen.classList.remove("hidden");
  }
}

function resetGameState() {
  anagram = null;
  updateGuessesLeft();
  userWord.value = "";
  userHint.value = "";
  userInput.value = "";

  scrambled.textContent = "";
  hintDisplay.textContent = "";
  status.textContent = "";
  prog.textContent = "";
  if (winMessage) {
    winMessage.textContent = "";
  }

  guessButton.disabled = true;
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  yesBtn.disabled = true;
  noBtn.disabled = true;
  if (restart) {
    restart.classList.add("hidden");
  }
}

function updateGuessesLeft() {
  if (!guessesLeft) return;
  if (!anagram) {
    guessesLeft.textContent = "";
    return;
  }
  const remaining = Math.max(0, MAX_GUESSES - anagram.numOfGuesses);
  guessesLeft.textContent = "Guesses left: " + remaining;
}

// Start on the Let's Play screen
showScreen(introScreen);

if (letsPlayBtn) {
  letsPlayBtn.addEventListener("click", function () {
    showScreen(setUp);
    userWord.focus();
  });
}

userWord.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    userHint.focus();
  }
});

userInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter" && !guessButton.disabled) {
    guessButton.click();
  }
});

startButton.addEventListener("click", function () {
  const secretWord = userWord.value;
  const hint = userHint.value;

  anagram = new Anagram(secretWord, hint);
  userWord.value = "";
  userHint.value = "";

  hintDisplay.textContent = "";
  status.textContent = "";
  prog.textContent = "";
  if (restart) {
    restart.classList.add("hidden");
  }

  updateGuessesLeft();

  scrambled.textContent = "Unscramble this: " + anagram.getScrambled();
  guessButton.disabled = false;
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  yesBtn.disabled = true;
  noBtn.disabled = true;

  showScreen(gamePlay);
  userInput.focus();
});

guessButton.addEventListener("click", function () {
  if (!anagram || anagram.numOfGuesses >= MAX_GUESSES) {
    return;
  }
  const guess = userInput.value;
  userInput.value = "";

  if (guess.trim().toLowerCase() === anagram.getWord()) {
    guessButton.disabled = true;
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    yesBtn.disabled = true;
    noBtn.disabled = true;
    status.textContent = "";
    prog.textContent = "";

    if (winMessage) {
      winMessage.textContent = "boom shakalaka you got it woohoo";
    }
    showScreen(winScreen);
    return;
  }

  status.textContent = "WRONG";
  prog.textContent = anagram.help(anagram.getWord(), guess);
  updateGuessesLeft();

  if (anagram.numOfGuesses >= MAX_GUESSES) {
    guessButton.disabled = true;
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    yesBtn.disabled = true;
    noBtn.disabled = true;
    status.textContent = "WRONG\nToo many tries loser\nno more tries for you";
    if (restart) {
      restart.classList.remove("hidden");
    }
  }
});

yesBtn.style.display = "none";
noBtn.style.display = "none";
yesBtn.disabled = true;
noBtn.disabled = true;

yesBtn.addEventListener("click", function () {
  if (!anagram) {
    return;
  }
  hintDisplay.textContent = "YOUR HINT: " + anagram.hint;
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  yesBtn.disabled = true;
  noBtn.disabled = true;
});

noBtn.addEventListener("click", function () {
  if (!anagram) {
    return;
  }
  hintDisplay.textContent = "welp your loss";
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  yesBtn.disabled = true;
  noBtn.disabled = true;
});

if (playAgainWinBtn) {
  playAgainWinBtn.addEventListener("click", function () {
    resetGameState();
    showScreen(setUp);
    userWord.focus();
  });
}

if (restart) {
  restart.addEventListener("click", function () {
    resetGameState();
    showScreen(setUp);
    userWord.focus();
  });
}

    
