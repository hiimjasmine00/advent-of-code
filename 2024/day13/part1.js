// Big relief coming from Day 12.
// I came up with a pretty good solution, but nothing could have prepared me for part 2.
// hiimjustin000 December 18, 2024

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.resolve(__dirname, "input.txt"), "utf8");
const machines = input.replace(/\r/g, "").split("\n\n").filter(x => x != "").map(x => {
    const lines = x.split("\n").filter(x => x != "");
    const machine = {};
    for (const line of lines) {
        if (line.startsWith("Button A: ")) {
            const match = line.match(/Button A: X\+(\d+), Y\+(\d+)/);
            machine.a = [parseInt(match[1]), parseInt(match[2])];
        } else if (line.startsWith("Button B: ")) {
            const match = line.match(/Button B: X\+(\d+), Y\+(\d+)/);
            machine.b = [parseInt(match[1]), parseInt(match[2])];
        } else if (line.startsWith("Prize: ")) {
            const match = line.match(/Prize: X=(\d+), Y=(\d+)/);
            machine.prize = [parseInt(match[1]), parseInt(match[2])];
        }
    }
    return machine;
});

let result = 0;
for (const machine of machines) {
    for (let i = 0; i < 100; i++) {
        const product = machine.prize[0] - machine.a[0] * i;
        if (product < machine.b[0]) break;  
        if (product % machine.b[0] == 0) {
            const j = product / machine.b[0];
            if (j < 101 && machine.prize[1] == machine.a[1] * i + machine.b[1] * j) {
                result += i * 3 + j;
                break;
            }
        }
    }
}

console.log(result);
