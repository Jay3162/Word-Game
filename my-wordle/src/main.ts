import './style.css'
import { wordChecker } from './wordle.ts'
import { type GameState } from './type.ts';

const getWord = async () => {
    try {
        let request = await fetch("https://api.datamuse.com/words?ml=ocean&sp=?????&max=1", { "headers": {"content-type": "application/json"}, method: "GET"})

        let response = await request.json()

        return response;
    } catch(e) {
        console.log(e)
    }

}

const showWord = async () => {
    let result = await getWord()
    console.log(result[0].word)
    return result[0].word;
}

showWord();

let myWord = showWord()

console.log("myWord", myWord)

let state: GameState = {
  solution: "squid",
  guesses: [],
  currentAttempt: 0,
  currentGuess: "",
  isGameOver: false,
  hasWon: false
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
<form class="guess-form">
  <input class="guess-input" name="string" value="" type="text"/>
  <input class="guess-submit" type="submit"/>
</form>
<div class="tile-wrapper"></div>
<h2 class="win-msg" style="display: none;">You Win!</h2>
`

let getRowInput = document.querySelector<HTMLInputElement>(".guess-input");
let guessSubmit = document.querySelector<HTMLInputElement>(".guess-form");
let gameBoard = document.querySelector<Element>(".tile-wrapper");
guessSubmit?.addEventListener("submit", (e) => {
  e.preventDefault();
  let userGuess = getRowInput.value;

  let currentResult = wordChecker(state.solution, userGuess);
  state.guesses.push(currentResult)
  state.currentAttempt += 1;
  state.currentGuess = userGuess;
  if (state.currentAttempt >= 6) {
    state.isGameOver = true;
  }
  
  console.log("state.guesses", currentResult)
  let temp;
  let newRow;
  console.log("length", userGuess.length)
  if (userGuess.length == 5) {
    newRow = document.createElement("div");
    newRow.classList.add("board-row")
    for (let j = 0; j < currentResult.letters.length; j++) {
      if (currentResult.scores[j] == 0) {
        temp = document.createElement("p");
        temp.classList.add("board-empty");
        temp.classList.add("el");
        newRow.appendChild(temp);
        temp = "";
      } else if (currentResult.scores[j] == 1) {
        temp = `<p class="board-letter el">${currentResult.letters[j]}</p>`;
        newRow.insertAdjacentHTML("beforeend", temp);
        temp = "";
      } else {
        temp = `<p class="board-letter-2 el">${currentResult.letters[j]}</p>`;
        newRow.insertAdjacentHTML("beforeend", temp);
        temp = "";
      }
    }
    gameBoard?.appendChild(newRow);
    newRow = "";
  } else {
    alert("enter a 5 letter word please")
  }
    

  if (state.solution == state.currentGuess) {
    state.isGameOver = true;
    state.hasWon = true;
    document.querySelector(".win-msg").style.display = "block";
  }

})
