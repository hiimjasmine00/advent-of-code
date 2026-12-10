// Another night and some more code coming along.
// This one is scarily easy. I think there's something crazy coming next.
// Whatever. My approach worked. Let's move on.
// https://adventofcode.com/2026/day/8
// hiimjasmine00 December 8, 2026 12:53am (00:53-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0);

const seed = input[0].split(" ")[1];
const start = parseInt(input[1].split(" ")[2]);
const length = parseInt(input[2].split(" ")[2]);

let password = seed;
for (let i = 0; password.length < start + length; i++) {
    for (let j = i * 2; j >= i; j--) {
        password += password[j];
    }
}

console.log(password.slice(start - 1, length + start - 1));
