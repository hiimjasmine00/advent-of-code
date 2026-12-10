// This was not solved using code. This was solved manually using the Chinese Remainder Theorem.
// Very very nice looking Christmas tree displayed in the console.
// I looked for a pattern in the output, checking when it would be a horizontal or vertical cluster of robots,
// then I used the theorem to find the time when the robots would be in the shape of a Christmas tree.
// Sounds like a very AI-proof puzzle.
// hiimjustin000 December 18, 2024

//const fs = require("fs");
//const path = require("path");
import fs from "fs"; // I hate ESM on God
import path from "path";
import url from "url";
const __dirname = path.dirname(url.fileURLToPath(import.meta.url));
const input = fs.readFileSync(path.resolve(__dirname, "input.txt"), "utf8");
const width = 101;
const height = 103;
const robots = input.replace(/\r/g, "").split("\n").filter(x => x != "").map(x => {
    const parts = x.split(" ");
    return { position: parts[0].slice(2).split(",").map(x => parseInt(x)), velocity: parts[1].slice(2).split(",").map(x => parseInt(x)) };
});

process.stdout.write("\x1bc");
for (let i = 0; true; i++) {
    const positions = new Array(height).fill(0).map(() => new Array(width).fill(0));
    for (const robot of robots) {
        positions[robot.position[1]][robot.position[0]]++;
    }

    await new Promise(resolve => setTimeout(resolve, 250));

    process.stdout.write("\x1b[0;0f");
    process.stdout.write(positions.map(x => x.map(y => y == 0 ? "." : y.toString()).join("")).join("\n") + "\n");
    process.stdout.write(`${i + 1} seconds elapsed`);

    for (const robot of robots) {
        robot.position[0] = (width + ((robot.position[0] + robot.velocity[0]) % width)) % width;
        robot.position[1] = (height + ((robot.position[1] + robot.velocity[1]) % height)) % height;
    }
}

const middleX = (width - 1) / 2;
const middleY = (height - 1) / 2;
console.log(robots.filter(x => x.position[0] < middleX && x.position[1] < middleY).length *
    robots.filter(x => x.position[0] > middleX && x.position[1] < middleY).length *
    robots.filter(x => x.position[0] < middleX && x.position[1] > middleY).length *
    robots.filter(x => x.position[0] > middleX && x.position[1] > middleY).length);
