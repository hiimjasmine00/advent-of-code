// Oriented grid patterns? Really?
// I'll just have to do the thing I skipped in part 1: Making the actual grid.
// https://adventofcode.com/2026/day/6#part2
// hiimjasmine00 December 6, 2026 3:39am (03:39-05:00) EST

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

function independentLight(targetLight, parentLight) {
    const parentLights = lights[parentLight];
    const targetLights = lights[targetLight];
    const found = targetLights.find(x => x != parentLight && parentLights.findIndex(y => y != targetLight && lights[y].includes(x)) < 0);
    if (parentLights.findIndex(x => x < 4) >= 0 && targetLights.findIndex(x => x < 4) >= 0) console.log(targetLight);
    return typeof found != "undefined" ? found : 0;
}

const lightKeys = Object.keys(lights);
const startingLight = parseInt(lightKeys.find(x => lights[x].length == 2));
const usedLights = [];
const width = Math.sqrt(lightKeys.length);
const lightMap = Array(width).fill(0).map(() => Array(width).fill(0));
lightMap[0][0] = startingLight;
let light = startingLight;
let z = 0;
while (true) {
    usedLights.push(light);
    lightMap[z][z] = light;

    const connections = [];
    for (const subLight of lights[light]) {
        if (usedLights.includes(subLight)) continue;
        usedLights.push(subLight);
        const subLights = lights[subLight];
        connections.push(subLights);
        if (z > 0) {
            if (subLights.includes(lightMap[z - 1][z + 1])) {
                lightMap[z][z + 1] = subLight;
                let currentLight = subLight;
                let currentLightBack = light;
                for (let x = z + 2; x < width; x++) {
                    const result = independentLight(currentLight, currentLightBack);
                    currentLightBack = currentLight;
                    currentLight = result;
                    lightMap[z][x] = result;
                }
            }
            else if (subLights.includes(lightMap[z + 1][z - 1])) {
                lightMap[z + 1][z] = subLight;
                let currentLight = subLight;
                let currentLightBack = light;
                for (let y = z + 2; y < width; y++) {
                    const result = independentLight(currentLight, currentLightBack);
                    currentLightBack = currentLight;
                    currentLight = result;
                    lightMap[y][z] = result;
                }
            }
        }
        else if (lightMap[0][1] == 0) {
            lightMap[0][1] = subLight;
            let currentLight = subLight;
            let currentLightBack = light;
            for (let x = 2; x < width; x++) {
                const result = independentLight(currentLight, currentLightBack);
                currentLightBack = currentLight;
                currentLight = result;
                lightMap[0][x] = result;
            }
        }
        else {
            lightMap[1][0] = subLight;
            let currentLight = subLight;
            let currentLightBack = light;
            for (let y = 2; y < width; y++) {
                const result = independentLight(currentLight, currentLightBack);
                currentLightBack = currentLight;
                currentLight = result;
                lightMap[y][0] = result;
            }
        }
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
    else {
        light = nextLight;
        z++;
    }
}

const oneCoords = [];
const twoCoords = [];
const twentyTwentySixCoords = [];
for (let y = 0; y < width; y++) {
    for (let x = 0; x < width; x++) {
        if (lightMap[y][x] == 1) {
            oneCoords.push(x, y);
        }
        else if (lightMap[y][x] == 2) {
            twoCoords.push(x, y);
        }
        else if (lightMap[y][x] == 2026) {
            twentyTwentySixCoords.push(x, y);
        }
    }
}

if (oneCoords[0] < twoCoords[0]) {
    console.log(`${twentyTwentySixCoords[1] + 47 - oneCoords[1]},${twentyTwentySixCoords[0] + 30 - oneCoords[0]}`);
}
else {
    console.log(`${twentyTwentySixCoords[0] + 47 - oneCoords[0]},${twentyTwentySixCoords[1] + 30 - oneCoords[1]}`);
}
