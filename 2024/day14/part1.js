// Getting farther into this advent calendar, we're now at day 14.
// This problem wasn't too bad, but I can sense things are about to get a lot harder.
// hiimjustin000 December 18, 2024

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.resolve(__dirname, "input.txt"), "utf8");
const width = 101;
const height = 103;
const robots = input.replace(/\r/g, "").split("\n").filter(x => x != "").map(x => {
    const parts = x.split(" ");
    return { position: parts[0].slice(2).split(",").map(x => parseInt(x)), velocity: parts[1].slice(2).split(",").map(x => parseInt(x)) };
});

for (let i = 0; i < 100; i++) {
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
