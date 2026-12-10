// Adapted from Devjeet Saha's solution.
// It was really annoying to get the bitwise operations right, because Node.js truncates the result of a bitwise operation to a 32-bit signed integer.
// https://github.com/Dev-x777/AdventOfCode24/blob/main/day17_p2.py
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

function getValue(value, regs) {
    if (value < 4) return value;
    switch (value) {
        case 4:
            return regs.A;
        case 5:
            return regs.B;
        case 6:
            return regs.C;
        default:
            return 0;
    }
}

function getOutput(regs) {
    const output = [];
    for (let i = 0; i < instructions.length; i += 2) {
        const op = instructions[i];
        const arg = instructions[i + 1];
        switch (op) {
            case 0:
                regs.A = Math.floor(regs.A / 2 ** getValue(arg, regs));
                break;
            case 1:
                regs.B ^= arg;
                break;
            case 2:
                regs.B = getValue(arg, regs) & 7;
                break;
            case 3:
                if (regs.A != 0) {
                    i = arg - 2;
                    continue;
                }
                break;
            case 4:
                regs.B ^= regs.C;
                break;
            case 5:
                output.push(getValue(arg, regs) & 7);
                break;
            case 6:
                regs.B = Math.floor(regs.A / 2 ** getValue(arg, regs));
                break;
            case 7:
                regs.C = Math.floor(regs.A / 2 ** getValue(arg, regs));
                break;
        }
    }

    return output;
}

let registerA = 0;
let i = 1;
let start = 0;
while (i >= 0 && i <= instructions.length) {
    registerA *= 8;
    if (start < 8) {
        for (let j = start; j < 8; j++) {
            if (getOutput({ A: registerA + j, B: registers.B, C: registers.C }).join(",") == instructions.slice(-i).join(",")) {
                i++;
                registerA += j;
                start = 0;
                break;
            }
            else if (j == 7) {
                i--;
                registerA = Math.floor(registerA / 8);
                start = (registerA & 7) + 1;
                registerA = Math.floor(registerA / 8);
            }
        }
    }
    else {
        i--;
        registerA = Math.floor(registerA / 8);
        start = (registerA & 7) + 1;
        registerA = Math.floor(registerA / 8);
    }
}

console.log(registerA);
