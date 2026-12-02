// Wow, that worked? Okay.
// Let's check the next par... Oh. My goodness.
// I'm going to be real, I think I cooked up a decent solution.
// Now it's time to sleep.
// https://adventofcode.com/2026/day/2#part2
// hiimjasmine00 December 2, 2026 1:21am (01:21-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .split("")
    .filter(x => "roygbv".includes(x));

let currentChar = "r";
let result = 0;
const inputCopy = input.slice();
while (inputCopy.length > 0) {
    let found = inputCopy.indexOf(currentChar);
    if (found < 0) {
        let maxDistance = 0;
        for (let i = 0; i < inputCopy.length; i++) {
            const instructionIndex = "roygbv".indexOf(inputCopy[i]);
            const currentIndex = "roygbv".indexOf(currentChar);
            const distance = instructionIndex > currentIndex ? (instructionIndex - currentIndex) : (6 - (currentIndex - instructionIndex));
            if (distance > maxDistance) {
                found = i;
                maxDistance = distance;
            }
        }

        result += maxDistance;
    }
    else result += 6;

    currentChar = inputCopy.splice(found, 1)[0];
}

console.log(result);
