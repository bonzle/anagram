class Anagram
{
  constructor(userWord, userHint)
  {
    this.word = userWord;
    this.hint = userHint;
    this.scrambled = this.scrambleWord(userWord);
    this.numOfGuesses = 0;
  }
  removeLetterAtIndex(word, index)
  {
    const firstHalf = word.substring(0, index);
    const secondHalf = word.substring(index + 1);
    return firstHalf + secondHalf;
  }
  scrambleWord(rightWord)
  {
    let wordToScramble = rightWord;
    let scrambled = "";
    const length = rightWord.length;
    for(let i = 0; i < length; i++)
    {
      let random = Math.floor(Math.random() * wordToScramble.length);
      let letter = wordToScramble.charAt(random);
      wordToScramble = this.removeLetterAtIndex(wordToScramble, random);
      scrambled += letter;
    }
    return scrambled;
  }
  getWord()
  {
    return this.word;
  }
  getScrambled()
  {
    return this.scrambled;
  }
  help(rightWord, guess)
  {
    this.numOfGuesses++;
    let rightLetters = "";
    for(let i = 0; i < rightWord.length; i++)
    {
      if (i < guess.length && rightWord.charAt(i) === guess.charAt(i)) 
      {
        rightLetters += guess.charAt(i);
      }
      else 
      {
        rightLetters += "_";
      }
      if (i < rightWord.length - 1) 
      {
        rightLetters += " ";
      }
    }
    if(rightLetters.length < 1)
    {
      rightLetters += "There are no letters in the right place.";
    }
    if(this.numOfGuesses === 3)
    {
      const hint = document.getElementById("choiceHint");
      const yeshint = document.getElementById("yesbtn");
      const nohint = document.getElementById("nobtn");
      if (hint)
      {
        hint.textContent="Do you want a hint?";
      }
      if (yeshint)
      {
        yeshint.style.display = "inline-block";
        yeshint.disabled = false;
        
      }
      if (nohint)
      {
        nohint.style.display = "inline-block";
        nohint.disabled = false;
      }
    } 
    return "PROGRESS: " + rightLetters;
  }
}
let anagram = null;

const userWord = document.getElementById("userWord");
const userHint = document.getElementById("userHint");
const startButton = document.getElementById("startGame");
const guessButton = document.getElementById("guessButton");
const userInput = document.getElementById("guess");
const scrambled = document.getElementById("scrambledDisplay");
const status = document.getElementById("statusMessage");
const prog = document.getElementById("progress");
const gamePlay = document.getElementById("gamePlay");
gamePlay.style.display = "none";

const setUp = document.getElementById("setUp");
setUp.style.display = "block";

const guessesLeft = document.getElementById("guessesLeft");
const MAX_GUESSES = 5;

function updateGuessesLeft() {
  if (!anagram) {
    guessesLeft.textContent = "";
    return;
  }
  const remaining = Math.max(0, MAX_GUESSES - anagram.numOfGuesses);
  guessesLeft.textContent = "Guesses left: " + remaining;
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
startButton.addEventListener("click", function(){
  const secretWord = userWord.value;
  const hint = userHint.value;

  anagram = new Anagram(secretWord, hint);
  userWord.value = "";
  userHint.value = "";

  updateGuessesLeft();

  scrambled.textContent= "Unscramble this: " + anagram.getScrambled();
  guessButton.disabled = false;
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  yesBtn.disabled = true;
  noBtn.disabled = true;
  gamePlay.style.display = "block";
  setUp.style.display = "none";
}
)
guessButton.addEventListener("click", function(){
  if(!anagram || anagram.numOfGuesses >= 5)
  {
    return;
  }
  const guess = userInput.value;
  userInput.value = "";
  if(guess === anagram.getWord())
  {
    guessButton.disabled = true;
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    yesBtn.disabled = true;
    noBtn.disabled = true;
    status.textContent = "boom shakalaka you got it woohoo";
    prog.textContent = "";
    return;
  }
  status.textContent = "WRONG";
  prog.textContent= anagram.help(anagram.getWord().toLowerCase(), guess);
  updateGuessesLeft();
  if(anagram.numOfGuesses >= 5)
  {
    guessButton.disabled = true;
    yesBtn.style.display = "none";
    noBtn.style.display = "none";
    yesBtn.disabled = true;
    noBtn.disabled = true;
    status.textContent = "WRONG\nToo many tries loser\nno more tries for you";
  }
});
const hintDisplay = document.getElementById("choiceHint");
const yesBtn = document.getElementById("yesbtn");
const noBtn = document.getElementById("nobtn");
yesBtn.style.display = "none";
noBtn.style.display = "none";
yesBtn.disabled = true;
noBtn.disabled = true;
yesBtn.addEventListener("click", function(){
if(!anagram)
{
  return;
}
hintDisplay.textContent= "YOUR HINT: " + anagram.hint; 
yesbtn.disabled = true;
nobtn.disabled = true;
});
noBtn.addEventListener("click", function(){
  if(!anagram)
  {
    return;
  }
  hintDisplay.textContent = "welp your loss";
  yesbtn.disabled = true;
  nobtn.disabled = true;
});
const restart = document.getElementById("restart");
restart.addEventListener("click", function(){
  anagram = null;
  updateGuessesLeft();
  userWord.value = "";
  userHint.value = "";
  userInput.value = "";

  scrambled.textContent = "";
  hintDisplay.textContent = "";
  status.textContent = "";
  prog.textContent = "";

  guessButton.disabled = true;
  yesBtn.style.display = "none";
  noBtn.style.display = "none";
  yesBtn.disabled = false;
  noBtn.disabled = false;
  setUp.style.display = "block";
  gamePlay.style.display = "none";
});



