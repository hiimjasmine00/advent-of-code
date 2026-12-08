// Just as I expected. That was not enough.
// Honestly, I am running out of ideas for solutions.
// I will predict I will be completely dry by day 9.
// https://adventofcode.com/2026/day/8#part2
// hiimjasmine00 December 8, 2026 1:54am (01:54-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0);

const seed = input[0].split(" ")[1];
const start = BigInt(input[1].split(" ")[2]) + 100000000000000n;
const length = BigInt(input[2].split(" ")[2]);

const seedIndices = {};
function seedIndex(index) {
    if (index <= seed.length) return index;

    if (seedIndices.hasOwnProperty(index.toString())) return seedIndices[index];

    let seedAppend = 1n;
    let seedLength = BigInt(seed.length);
    while (seedAppend + seedLength < index) {
        seedLength += seedAppend;
        seedAppend++;
    }

    const result = seedIndex(seedAppend * 2n - index + seedLength);
    seedIndices[index.toString()] = result;
    return result;
}

let password = "";
for (let i = start; i < start + length; i++) {
    password += seed[seedIndex(i) - 1n];
}

console.log(password);
