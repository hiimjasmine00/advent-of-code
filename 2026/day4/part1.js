// Isn't it crazy how there is only one Sunday in this whole thing?
// Here's another challenge. I am very tired.
// I don't know what approach I even want to do here.
// Much apologies to u/Blooming_Prime. I'm still not using AI.
// https://adventofcode.com/2026/day/4
// hiimjasmine00 December 4, 2026 8:39am (08:39-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0)
    .map(x => x.split(""));

let result = 0;
for (const line of input) {
    let hasResult = false;
mainLoop:
    for (let i = 1; i < line.length; i++) {
        const characters = line.map(() => "");
        for (let j = 0; j < line.length; j++) {
            const charIndex = j % i;
            if (characters[charIndex] == line[j] || line[j] == "?") continue;
            else if (characters[charIndex].length == 0) characters[charIndex] = line[j];
            else continue mainLoop;
        }

        result += i;
        hasResult = true;
        break;
    }

    if (!hasResult) result += line.length;
}

console.log(result);
