// I think my bedtime problems might be amping up. I can barely touch a pillow after 10pm anymore.
// This calls for more code! Welcome back, everyone. Let's start finding some shovels.
// https://adventofcode.com/2026/day/7
// hiimjasmine00 December 7, 2026 7:10am (07:10-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0);

function getCoords(line) {
    const split = line.split(" ");
    if (line.includes("is at")) {
        return split[3].split(",").map(x => parseInt(x));
    }
    else if (line.includes("from")) {
        const diff = split[2].split(",").map(x => parseInt(x));
        const coords1 = getCoords(input.find(x => x.startsWith(`${split[4]} `)));
        return [coords1[0] + diff[0], coords1[1] + diff[1]];
    }
    else if (line.includes("is between")) {
        const coords1 = getCoords(input.find(x => x.startsWith(`${split[3]} `)));
        const coords2 = getCoords(input.find(x => x.startsWith(`${split[5]} `)));
        return [(coords1[0] + coords2[0]) / 2, (coords1[1] + coords2[1]) / 2];
    }
    else throw new Error(`Unhandled case: ${line}`);
}

console.log(getCoords(input.find(x => x.startsWith("SHOVEL "))).join(","));
