
const getWord = async () => {
    try {
        let request = await fetch("https://api.datamuse.com/words?ml=ocean&sp=?????&max=1", { "headers": {"content-type": "application/json"}, method: "GET"})

        let response = await request.json()

        console.log(response[0].word)

        return response;
    } catch(e) {
        console.log(e)
    }

}

const showWord = async () => {
    let result = await getWord()
    return result;
}

let myWord = showWord()

console.log("myword", myWord)

