// This concludes the warm-up. Now back to my regular work.
// https://adventofcode.com/2026/day/1#part2
// hiimjasmine00 December 1, 2026 8:16am (08:16-05:00) EST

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

console.log(Object.entries(idMap).map(x => [Number(x[0]), x[1]]).sort((a, b) => a[1] - b[1]).slice(0, 3).reduce((a, x) => a * x[0], 1))
