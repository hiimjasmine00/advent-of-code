// Another early-morning solve coming your way.
// Welcome back! I would say I'm getting the hang of these, but these typically get very hard.
// I think I know what to do here. Let's begin.
// https://adventofcode.com/2026/day/5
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
    else {
        console.log("Unknown button:", button);
        return 0;
    }
}

const numbers = [];
for (const button1 of input) {
    for (const button2 of input) {
        for (const button3 of input) {
            const num = pushTheButton(pushTheButton(pushTheButton(0, button1), button2), button3);
            if (!numbers.includes(num)) numbers.push(num);
        }
    }
}

console.log(numbers.reduce((a, x) => a + x));
