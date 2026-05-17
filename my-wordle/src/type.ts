import { type WordCheckResult } from "./wordle";

export interface GameState {
  solution: string;          // The secret word, e.g., "BRICK"
  guesses: WordCheckResult[];    // An array of up to 6 completed guess rows
  currentAttempt: number;    // Which row are we on? (0 to 5)
  currentGuess: string;      // What the user has typed so far in the active row (e.g., "DR")
  isGameOver: boolean;       // Self-explanatory!
  hasWon: boolean;
}