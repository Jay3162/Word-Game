import './style.css'
import { wordChecker } from './wordle.ts'
import { type GameState } from './type.ts';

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
  console.log("row input", userGuess);
  wordChecker("squid", userGuess)
  state.guesses = wordChecker(state.solution, userGuess).letters
  state.currentAttempt += 1;
  state.currentGuess = userGuess;
  if (state.currentAttempt >= 6) {
    state.isGameOver = true;
  }
  let score = wordChecker(state.solution, userGuess).scores;
  console.log("score", score)
  console.log("state", state)
  let newRow = `<div class="board-row">${state.guesses}</div>`
  gameBoard?.insertAdjacentHTML("afterend", newRow);
  if (state.solution == state.currentGuess) {
    state.isGameOver = true;
    state.hasWon = true;
    document.querySelector(".win-msg").style.display = "block";
  }

})
