// Easy enough. This one: Not so much. I still need to develop my thinking skills.
// I might have to go with a queue approach. I've dealt with these types of problems before.
// https://adventofcode.com/2026/day/5#part2
// hiimjasmine00 December 5, 2026 9:16am (09:16-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0)[0]
    .split(" ");

function pushTheButton(num, button) {
    if (button.length == 3) return num * 10 + parseInt(button[1]);
    else if (button[1] == "*") return num * parseInt(button[2]);
    else if (button[1] == "/") return Math.floor(num / parseInt(button[2]));
    else if (button[2] == "-") return parseInt(num.toString().replace(new RegExp(button[1], "g"), button[4]));
    else if (button[1] == "o") return parseInt(num.toString(8));
    else if (button[1] == "b") return num < 10 ? 0 : parseInt(num.toString().slice(0, Math.floor(Math.log10(num))));
    else return 0;
}

const numbers = [];
const queue = [0];
while (queue.length > 0) {
    const num = queue.shift();
    if (numbers.includes(num)) continue;
    else numbers.push(num);
    for (const button of input) {
        const num2 = pushTheButton(num, button);
        if (num2 < 10000) queue.push(num2);
    }
}

console.log(numbers.reduce((a, x) => a + x));
