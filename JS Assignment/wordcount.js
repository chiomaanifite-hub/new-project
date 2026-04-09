const sentence = "hey, happy to see you here";
let wordCounter = 0;

for(let i = 0; i<sentence.length; i++) {
    if(sentence[i] === ' ') {
        wordCounter = wordCounter + 1;
    }
}

console.log(wordCounter + 1); 6
