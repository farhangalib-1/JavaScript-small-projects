const prompt = require("prompt-sync")();

const n = Math.floor(Math.random() * 100) + 1;

let i;

while (i !== n) {
    i = Number(prompt("Enter your number: "));

    if (i > n) {
        console.log("Too high");
    }
    else if (i < n) {
        console.log("Too low");
    }
    else {
        console.log("Guessed successfully!");
    }
}