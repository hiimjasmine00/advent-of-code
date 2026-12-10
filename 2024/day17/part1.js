// This problem reminded me of x64 Assembly, with the instruction sets and all.
// A neat little problem, I'd say.
// hiimjustin000 December 21, 2024

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.resolve(__dirname, "input.txt"), "utf8");
const inputs = input.replace(/\r/g, "").split("\n\n");
const registers = Object.fromEntries(inputs[0].split("\n").filter(x => x != "").map(x => {
    const parts = x.split(": ");
    return [parts[0].split(" ")[1], parseInt(parts[1])];
}));
const instructions = inputs[1].split("Program: ")[1].split(",").map(Number);

function getValue(value) {
    if (value < 4) return value;
    switch (value) {
        case 4:
            return registers.A;
        case 5:
            return registers.B;
        case 6:
            return registers.C;
        default:
            return 0;
    }
}

const output = [];
for (let i = 0; i < instructions.length; i += 2) {
    const op = instructions[i];
    const arg = instructions[i + 1];
    switch (op) {
        case 0:
            registers.A = Math.floor(registers.A / 2 ** getValue(arg));
            break;
        case 1:
            registers.B ^= arg;
            break;
        case 2:
            registers.B = getValue(arg) & 7;
            break;
        case 3:
            if (registers.A != 0) {
                i = arg - 2;
                continue;
            }
            break;
        case 4:
            registers.B ^= registers.C;
            break;
        case 5:
            output.push(getValue(arg) & 7);
            break;
        case 6:
            registers.B = Math.floor(registers.A / 2 ** getValue(arg));
            break;
        case 7:
            registers.C = Math.floor(registers.A / 2 ** getValue(arg));
            break;
    }
}

console.log(output.join(","));
