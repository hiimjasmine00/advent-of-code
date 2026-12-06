// Waiting all day for a Sunday... morning?
// Hello, friends! Time for some more code. My keyboard is still busted.
// Grid patterns? I'm not sure if it will be easy, but I know what to do here.
// https://adventofcode.com/2026/day/6
// hiimjasmine00 December 6, 2026 1:43am (01:43-05:00) EST

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0);

function appendUnique(arr1, arr2) {
    for (const elem of arr2) {
        if (!arr1.includes(elem)) arr1.push(elem);
    }
}

const lights = {};
for (const line of input) {
    const split1 = line.split("-");
    const light = parseInt(split1[0]);
    const connections = split1[1].split(",").map(x => parseInt(x));
    if (!lights[light]) lights[light] = [];
    appendUnique(lights[light], connections);
    for (const light2 of connections) {
        if (!lights[light2]) lights[light2] = [];
        appendUnique(lights[light2], [light]);
    }
}

const startingLight = parseInt(Object.keys(lights).find(x => lights[x].length == 2));
const usedLights = [];
const lightList = [];
let light = startingLight;
while (true) {
    usedLights.push(light);
    lightList.push(light);

    const connections = [];
    for (const subLight of lights[light]) {
        if (usedLights.includes(subLight)) continue;
        usedLights.push(subLight);
        connections.push(lights[subLight]);
    }

    if (connections.length == 0) break;

    const nextLight = connections[0].find(x => {
        if (usedLights.includes(x)) return false;
        for (let i = 1; i < connections.length; i++) {
            if (!connections[i].includes(x)) return false;
        }
        return true;
    });
    if (typeof nextLight == "undefined") break;
    else light = nextLight;
}

console.log(lightList[Math.floor(lightList.length / 2)]);
