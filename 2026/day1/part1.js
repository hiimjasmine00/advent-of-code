// Wait, what month is it again? Oh, it's December!
// Welcome back, friends! It's time for another edition of Advent of Code.
// I'm now officially a high school graduate! The biggest surprise to me is that it only took four years.
// Nothing else to say here, let's just get to the challenge.
// https://adventofcode.com/2026/day/1
// hiimjasmine00 December 1, 2026 8:14am (08:14-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0)
    .map(x => parseInt(x));

/** @type Record<string, number> */
const idMap = {};

for (const id of input) {
    if (!idMap[id]) idMap[id] = 0;
    idMap[id]++;
}

console.log(Object.entries(idMap).map(x => [Number(x[0]), x[1]]).sort((a, b) => b[1] - a[1]).slice(0, 3).reduce((a, x) => a * x[0], 1))
