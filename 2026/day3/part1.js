// I was just about to do some missing homework. Yep. I'm never letting an assignment slip ever again.
// Welcome back to more code. It's starting to get a bit more difficult now.
// I will use the tried and true method of "Check until it works" that I discovered during elementary school.
// https://adventofcode.com/2026/day/3
// hiimjasmine00 December 3, 2026 8:29am (08:29-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0)
    .map(x => x.split(""));

let result = 0;
for (let y = 0; y < input.length; y++) {
    const row = input[y];
    for (let x = 0; x < row.length; x++) {
        if (row[x] == "#") {
            const maximum = Math.min(input.length - y, row.length - x);
            for (let i = 1; i < maximum; i++) {
                const row2 = input[y + i]
                if (row[x + i] == "#" && row2[x] == "#" && row2[x + i] == "#") result++;
            }
        }
    }
}

console.log(result);
