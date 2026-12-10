// When the boxes become wider, things really get out of hand.
// What I essentially did was I preserved the part 1 code for horizontal movement, and I added a new part for vertical movement.
// I'm surprised I managed to get a working solution first try, considering how long it took for me to get there.
// hiimjustin000 December 18, 2024

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.resolve(__dirname, "input.txt"), "utf8");
const inputs = input.replace(/\r/g, "").split("\n\n");
const map = inputs[0].replace(/#/g, "##").replace(/O/g, "[]").replace(/\./g, "..").replace(/@/g, "@.").split("\n").filter(x => x != "").map(x => x.split(""));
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
        else if (map[y1][x1] == "[") boxes.push([x1, y1, true]);
        else if (map[y1][x1] == "]") boxes.push([x1, y1, false]);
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
    else if (boxes.some(([x1, y1]) => x1 == nx && y1 == ny) && dy == 0) {
        let x1 = nx;

        let safe = true;
        for (let j = 0; x1 + dx * j >= 0 && x1 + dx * j < map[0].length; j++) {
            if (!walls.some(([x2, y2]) => x2 == x1 + dx * j && y2 == y) && !boxes.some(([x2, y2]) => x2 == x1 + dx * j && y2 == y)) break;
            else if (walls.some(([x2, y2]) => x2 == x1 + dx * j && y2 == y)) {
                safe = false;
                break;
            }
        }

        if (!safe) continue;

        const newBoxes = boxes.slice();
        while (!walls.some(([x2, y2]) => x2 == x1 + dx && y2 == y) && boxes.some(([x2, y2]) => x2 == x1 && y2 == y)) {
            const boxIndex = boxes.findIndex(([x2, y2]) => x2 == x1 && y2 == y);
            newBoxes[boxIndex] = [x1 + dx, y, boxes[boxIndex][2]];
            x1 += dx;
        }

        if (!newBoxes.some(([x2, y2]) => x2 == nx && y2 == y)) x = nx;

        boxes.splice(0, boxes.length);
        for (const box of newBoxes) boxes.push(box);
    }
    else if (boxes.some(([x1, y1]) => x1 == nx && y1 == ny) && dy != 0) {
        const left = boxes.find(([x1, y1]) => x1 == nx && y1 == ny)[2];
        let y1 = ny;

        let safe = true;
        const boxesToMove = [];
        if (!left) boxesToMove.push([nx - 1, ny, true]);
        boxesToMove.push([nx, ny, left]);
        if (left) boxesToMove.push([nx + 1, ny, false]);
        const allBoxesToMove = boxesToMove.slice();
        while (boxesToMove.length > 0) {
            const remainingBoxes = boxesToMove.slice();
            boxesToMove.splice(0, boxesToMove.length);

            for (const box of remainingBoxes) {
                const [x2, y2] = box;
                if (walls.some(([x3, y3]) => x3 == x2 && y3 == y2 + dy)) {
                    safe = false;
                    break;
                }
                else if (boxes.some(([x3, y3]) => x3 == x2 && y3 == y2 + dy)) {
                    const foundBox = boxes.find(([x3, y3]) => x3 == x2 && y3 == y2 + dy);
                    if (!foundBox[2] && boxesToMove.findIndex(([x3, y3]) => x3 == x2 - 1 && y3 == y2 + dy) < 0) boxesToMove.push([x2 - 1, y2 + dy, true]);
                    boxesToMove.push([x2, y2 + dy, foundBox[2]]);
                    if (foundBox[2] && boxesToMove.findIndex(([x3, y3]) => x3 == x2 + 1 && y3 == y2 + dy) < 0) boxesToMove.push([x2 + 1, y2 + dy, false]);
                    allBoxesToMove.push(...boxesToMove);
                }
            }
        }

        if (!safe) continue;

        const newBoxes = boxes.slice();
        for (const box of allBoxesToMove) {
            newBoxes[boxes.findIndex(([x2, y2]) => x2 == box[0] && y2 == box[1])] = [box[0], box[1] + dy, box[2]];
        }

        if (!newBoxes.some(([x2, y2]) => x2 == x && y2 == ny)) y = ny;

        boxes.splice(0, boxes.length);
        for (const box of newBoxes) boxes.push(box);
    }
    else {
        x = nx;
        y = ny;
    }
}

console.log(boxes.reduce((a, [x1, y1, left]) => a + (left ? x1 + y1 * 100 : 0), 0));
