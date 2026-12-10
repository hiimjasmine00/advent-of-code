// Delightful. Now time for the second part.
// Every time I think it can't get any worse, it does.
// Let's get diagonal with this one.
// https://adventofcode.com/2026/day/3#part2
// hiimjasmine00 December 3, 2026 9:08am (09:08-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0)
    .map(x => x.split(""));

const squares = [];
for (let y = 0; y < input.length; y++) {
    const row = input[y];
    for (let x = 0; x < row.length; x++) {
        if (row[x] == "#") {
            for (let iy = 1; iy < input.length - y; iy++) {
                for (let ix = -x; ix < input.length - x; ix++) {
                    const row2 = input[y + iy];
                    if (typeof row2 == "undefined") continue;
                    const row3 = input[y + iy + ix];
                    if (typeof row3 == "undefined") continue;
                    const row4 = input[y + ix];
                    if (typeof row4 == "undefined") continue;
                    if (row2[x + ix] == "#" && row3[x + ix - iy] == "#" && row4[x - iy] == "#") {
                        const square = [
                            [x, y], [x + ix, y + iy], [x + ix - iy, y + iy + ix], [x - iy, y + ix]
                        ].sort((a, b) => a[0] == b[0] ? a[1] - b[1] : a[0] - b[0]).flat().join(";");
                        if (!squares.includes(square)) squares.push(square);
                    }
                }
            }
        }
    }
}

console.log(squares.length);
