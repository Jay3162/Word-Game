export interface WordCheckResult {
  scores: number[];
  letters: string[];
}

export function wordChecker(word: string, guess: string) {
    let guessArr = guess.split("");
    let solutionArr = word.split("")
    let toPaint = ["_", "_", "_", "_", "_"]
    let result = [0, 0, 0, 0, 0]

    for (let i = 0; i < guessArr.length; i++) {
        if (guessArr[i] == solutionArr[i]) {
            toPaint[i] = guessArr[i]
            solutionArr[i] = "_"
            result[i] = 2
        }
    }

    for (let i = 0; i < guess.length; i++) {
        // console.log("tile", i, solutionArr[i].indexOf(guessArr[i]))
        let toMatch = solutionArr.indexOf(guessArr[i])
        if (toMatch != -1) {
            toPaint[i] = guessArr[i]
            solutionArr[toMatch] = "*"
            result[i] = 1
        }
        
    }

    // console.log("solutionArr", solutionArr)
    // console.log("result", result)
    // console.log("toPaint", toPaint)

    return {
        scores: result,
        letters: toPaint
    }
}

// console.log("test: ", wordChecker("babes", "abbey"))