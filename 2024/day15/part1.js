// This was quite the challenging problem.
// Coincidentally, like day 14, this also features robots.
// I had some issues with moving the boxes around, but I eventually got it.
// hiimjustin000 December 18, 2024

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.resolve(__dirname, "input.txt"), "utf8");
const inputs = input.replace(/\r/g, "").split("\n\n");
const map = inputs[0].split("\n").filter(x => x != "").map(x => x.split(""));
const arrows = {
    "^": [0, -1],
    "v": [0, 1],
    "<": [-1, 0],
    ">": [1, 0]
};
const movements = inputs[1].replace(/\n/g, "").split("");

const boxes = [];
const walls = [];
let x = 0;
let y = 0;
for (let y1 = 0; y1 < map.length; y1++) {
    for (let x1 = 0; x1 < map[y1].length; x1++) {
        if (map[y1][x1] == "#") walls.push([x1, y1]);
        else if (map[y1][x1] == "O") boxes.push([x1, y1]);
        else if (map[y1][x1] == "@") {
            x = x1;
            y = y1;
        }
    }
}

for (let i = 0; i < movements.length; i++) {
    const movement = movements[i];
    const [dx, dy] = arrows[movement];
    const [nx, ny] = [x + dx, y + dy];

    if (walls.some(([x1, y1]) => x1 == nx && y1 == ny)) continue;
    else if (boxes.some(([x1, y1]) => x1 == nx && y1 == ny)) {
        let x1 = nx;
        let y1 = ny;

        let safe = true;
        for (let j = 0; x1 + dx * j >= 0 && x1 + dx * j < map[0].length && y1 + dy * j >= 0 && y1 + dy * j < map.length; j++) {
            if (!walls.some(([x2, y2]) => x2 == x1 + dx * j && y2 == y1 + dy * j) && !boxes.some(([x2, y2]) => x2 == x1 + dx * j && y2 == y1 + dy * j)) break;
            else if (walls.some(([x2, y2]) => x2 == x1 + dx * j && y2 == y1 + dy * j)) {
                safe = false;
                break;
            }
        }

        if (!safe) continue;

        const newBoxes = boxes.slice();
        while (!walls.some(([x2, y2]) => x2 == x1 + dx && y2 == y1 + dy) && boxes.some(([x2, y2]) => x2 == x1 && y2 == y1)) {
            newBoxes[boxes.findIndex(([x2, y2]) => x2 == x1 && y2 == y1)] = [x1 + dx, y1 + dy];
            x1 += dx;
            y1 += dy;
        }

        if (!newBoxes.some(([x2, y2]) => x2 == nx && y2 == ny)) {
            x = nx;
            y = ny;
        }

        boxes.splice(0, boxes.length);
        for (const box of newBoxes) boxes.push(box);
    }
    else {
        x = nx;
        y = ny;
    }
}

console.log(boxes.reduce((a, [x1, y1]) => a + x1 + y1 * 100, 0));
