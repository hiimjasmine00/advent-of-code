// What if there's no baseball next year? What am I going to...
// Oh, welcome back! It's time for the next puzzle.
// I'm thinking of a virtual approach to this one. This should be very interesting...
// https://adventofcode.com/2026/day/2
// hiimjasmine00 December 2, 2026 12:59am (00:59-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .split("")
    .filter(x => "roygbv".includes(x));

let currentChar = "r";
let result = 0;
for (const instruction of input) {
    const instructionIndex = "roygbv".indexOf(instruction);
    const currentIndex = "roygbv".indexOf(currentChar);
    result += instructionIndex > currentIndex ? (instructionIndex - currentIndex) : (6 - (currentIndex - instructionIndex));
    currentChar = instruction;
}

console.log(result);
