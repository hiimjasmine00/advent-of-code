// It was one barcode. Kill me now.
// Well, the last solution should work, still. I guess.
// Some of these second parts are easy when you already know what to do.
// https://adventofcode.com/2026/day/4#part2
// hiimjasmine00 December 4, 2026 8:47am (08:47-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0)
    .join("")
    .split("");

let result = 0;
mainLoop:
for (let i = 1; i < input.length; i++) {
    const characters = input.map(() => "");
    for (let j = 0; j < input.length; j++) {
        const charIndex = j % i;
        if (characters[charIndex] == input[j] || input[j] == "?") continue;
        else if (characters[charIndex].length == 0) characters[charIndex] = input[j];
        else continue mainLoop;
    }

    result += i;
    break;
}

console.log(result);
