// To put into perspective how long this took for me to perfect,
// I stayed two nights and one day at a hotel 6 hours away from home, and I still wasn't finished by the time I came back.
// I'm genuinely surprised how long it took to make a PART 1 SOLUTION.
// I had to borrow some ideas from Valalol's solution, but the solution is mostly mine.
// https://github.com/Valalol/Advent-of-Code/blob/main/2024/Day12/part1.js
// P.S.: If you uncomment all of the lines of commented code, you get a neat little visualization of the regions.
// hiimjustin000 December 17, 2024

const fs = require("fs");
const path = require("path");
const input = fs.readFileSync(path.resolve(__dirname, "input.txt"), "utf8");
const garden = input.replace(/\r/g, "").split("\n").filter(x => x != "").map(x => x.split(""));

const plants = {};

for (let y = 0; y < garden.length; y++) {
    for (let x = 0; x < garden[y].length; x++) {
        const plant = garden[y][x];
        if (!(plant in plants)) plants[plant] = 1;
        else plants[plant]++;
    }
}

const allRegions = [];
//process.stdout.write("\x1bc");
const plantEntries = Object.entries(plants);
for (const [plant, count] of plantEntries) {
    const regions = [];

    while (regions.flat().length < count) {
        //const flatRegions = regions.flat();
        //const allFlatRegions = allRegions.flatMap(x => x.region);
        let region = [];
        let x = -1;
        let y = -1;
    findLoop:
        for (let y1 = 0; y1 < garden.length; y1++) {
            for (let x1 = 0; x1 < garden[y1].length; x1++) {
                if (garden[y1][x1] == plant && (regions.length == 0 || regions.every(r => r.findIndex(v => v[0] == x1 && v[1] == y1) < 0))) {
                    y = y1;
                    x = x1;
                    break findLoop;
                }
            }
        }

        if (x < 0 || y < 0) break;

        const firstX = x;
        const firstY = y;

        let direction = 0;
        while (x >= 0 && y >= 0 && x < garden[y].length && y < garden.length) {
            if (region.findIndex(v => v[0] == x && v[1] == y) < 0) region.push([x, y]);

            if (x == firstX && y == firstY && direction == 3) break;

            /*process.stdout.write("\x1b[0;0f");
            const startY = y >= 100 ? 100 : y >= 50 ? 50 : 0;
            const endY = y >= 100 ? garden.length : y >= 50 ? 100 : 50;
            process.stdout.write(garden.map((z, y1) => z.map((w, x1) => region.findIndex(v => v[0] == x1 && v[1] == y1) >= 0 ? `\x1B[101m${w}\x1B[0m` :
                flatRegions.findIndex(v => v[0] == x1 && v[1] == y1) >= 0 ? `\x1B[92m${w}\x1B[0m` : allFlatRegions.findIndex(v => v[0] == x1 && v[1] == y1) >= 0 ? `\x1B[90m${w}\x1B[0m` : w)
                .join("")).slice(startY, endY).join("\n") + "\n");
            if (endY - startY < 50) process.stdout.write((" ".repeat(garden[0].length) + "\n").repeat(50 - (endY - startY)));
            const plantIndex = plantEntries.findIndex(w => w[0] == plant);
            process.stdout.write(`\u001b[2KRegion: ${regions.length + 1}, X: ${x} (${firstX}), Y: ${y} (${firstY}), Direction: ${direction} | ` +
                `${flatRegions.length + region.length}/${count} | ` +
                `${plantEntries.map(w => w[0]).map((w, i) => plant == w ? `\x1B[101m${w}\x1B[0m` : i < plantIndex ? `\x1B[92m${w}\x1B[0m` : w).join("/")}\u001b[0G`);*/

            switch (direction) {
                case 0:
                    if (y > 0 && garden[y - 1][x] == plant) {
                        direction = 3;
                        y--;
                    }
                    else if (x >= garden[y].length - 1 || garden[y][x + 1] != plant) direction = 1;
                    else x++;
                    break;
                case 1:
                    if (x < garden[y].length - 1 && garden[y][x + 1] == plant) {
                        direction = 0;
                        x++;
                    }
                    else if (y >= garden.length - 1 || garden[y + 1][x] != plant) direction = 2;
                    else y++;
                    break;
                case 2:
                    if (y < garden.length - 1 && garden[y + 1][x] == plant) {
                        direction = 1;
                        y++;
                    }
                    else if (x <= 0 || garden[y][x - 1] != plant) direction = 3;
                    else x--;
                    break;
                case 3:
                    if (x > 0 && garden[y][x - 1] == plant) {
                        direction = 2;
                        x--;
                    }
                    else if (y <= 0 || garden[y - 1][x] != plant) direction = 0;
                    else y--;
                    break;
            }
        }

        let minY = -1;
        let maxY = -1;
        for (const [, y] of region) {
            minY = minY < 0 || y < minY ? y : minY;
            maxY = maxY < 0 || y > maxY ? y : maxY;
        }

        const partialRegion = region.slice();

        for (let y = minY; y <= maxY; y++) {
            const xFiltered = region.filter(v => v[1] == y).map(v => v[0]);
            let startX = Math.min(...xFiltered);
            let endX = Math.max(...xFiltered);

            for (let x = startX; x <= endX; x++) {
                if (garden[y][x] == plant &&
                        ((y == minY || (garden[y - 1][x] == plant && region.findIndex(v => v[0] == x && v[1] == y - 1) >= 0)) ||
                        (x == startX || (garden[y][x - 1] == plant && region.findIndex(v => v[0] == x - 1 && v[1] == y) >= 0)))) {
                    if (region.findIndex(v => v[0] == x && v[1] == y) < 0) region.push([x, y]);
                    if (x - 1 != startX && garden[y][x - 1] == plant && region.findIndex(v => v[0] == x - 1 && v[1] == y) < 0) region.push([x - 1, y]);
                }
                else if (garden[y][x] == plant && (x == endX || (garden[y][x + 1] == plant && region.findIndex(v => v[0] == x + 1 && v[1] == y) >= 0))) {
                    if (region.findIndex(v => v[0] == x && v[1] == y) < 0) region.push([x, y]);
                    if (x - 1 != startX && garden[y][x - 1] == plant && region.findIndex(v => v[0] == x - 1 && v[1] == y) < 0) region.push([x - 1, y]);
                }
            }
        }

        regions.push(region);
        allRegions.push({ plant, region, perimeter: 0, partialRegion });
    }
}

const foundRegions = [];
for (const region of allRegions) {
    let minY = -1;
    let maxY = -1;
    for (const [, y] of region.region) {
        minY = minY < 0 || y < minY ? y : minY;
        maxY = maxY < 0 || y > maxY ? y : maxY;
    }

    for (let y = minY; y <= maxY; y++) {
        const xFiltered = region.region.filter(v => v[1] == y).map(v => v[0]);
        let startX = Math.min(...xFiltered);
        let endX = Math.max(...xFiltered);

        for (let x = startX; x <= endX; x++) {
            if (garden[y][x] != region.plant &&
                region.region.findIndex(v => v[0] == x - 1 && v[1] == y) >= 0 &&
                region.region.findIndex(v => v[0] == x && v[1] == y - 1) >= 0) {
                let foundRegion = null;
                for (const otherRegion of allRegions) {
                    if (otherRegion.region.findIndex(v => v[0] == x && v[1] == y) >= 0) {
                        foundRegion = otherRegion;
                        break;
                    }
                }

                if (foundRegion && foundRegions.findIndex(v => v == foundRegion) < 0) {
                    foundRegions.push(foundRegion);
                    const xPositions = [...new Set(foundRegion.partialRegion.map(v => v[0]))];
                    const yPositions = [...new Set(foundRegion.partialRegion.map(v => v[1]))];
                    let xEligible = false;
                    let yEligible = false;
                    let perimeterDuplicate = 0;
                    for (let i = 0; i < xPositions.length; i++) {
                        const xPos = xPositions[i];
                        let minYForX = -1;
                        let maxYForX = -1;
                        for (const [, y] of foundRegion.partialRegion.filter(v => v[0] == xPos)) {
                            minYForX = minYForX < 0 || y < minYForX ? y : minYForX;
                            maxYForX = maxYForX < 0 || y > maxYForX ? y : maxYForX;
                        }

                        if (minYForX < 0 || region.region.findIndex(v => v[0] == xPos && v[1] == minYForX - 1) < 0 ||
                            maxYForX >= garden.length - 1 || region.region.findIndex(v => v[0] == xPos && v[1] == maxYForX + 1) < 0) break;

                        if (region.partialRegion.findIndex(v => v[0] == xPos && v[1] == minYForX - 1) >= 0) perimeterDuplicate++;
                        if (region.partialRegion.findIndex(v => v[0] == xPos && v[1] == maxYForX + 1) >= 0) perimeterDuplicate++;

                        yEligible = i == xPositions.length - 1;
                    }
                    for (let i = 0; i < yPositions.length; i++) {
                        const yPos = yPositions[i];
                        let minXForY = -1;
                        let maxXForY = -1;
                        for (const [x] of foundRegion.partialRegion.filter(v => v[1] == yPos)) {
                            minXForY = minXForY < 0 || x < minXForY ? x : minXForY;
                            maxXForY = maxXForY < 0 || x > maxXForY ? x : maxXForY;
                        }

                        if (minXForY < 0 || region.region.findIndex(v => v[0] == minXForY - 1 && v[1] == yPos) < 0 ||
                            maxXForY >= garden[yPos].length - 1 || region.region.findIndex(v => v[0] == maxXForY + 1 && v[1] == yPos) < 0) break;

                        if (region.partialRegion.findIndex(v => v[0] == minXForY - 1 && v[1] == yPos) >= 0) perimeterDuplicate++;
                        if (region.partialRegion.findIndex(v => v[0] == maxXForY + 1 && v[1] == yPos) >= 0) perimeterDuplicate++;

                        xEligible = i == yPositions.length - 1;
                    }

                    if (xEligible && yEligible) region.perimeter += foundRegion.perimeter - perimeterDuplicate;
                }
            }
        }
    }
}

for (const region of allRegions) {
    let perimeter = 0;
    for (const [x, y] of region.region) {
        if (region.region.findIndex(v => v[0] == x + 1 && v[1] == y) < 0) perimeter++;
        if (region.region.findIndex(v => v[0] == x - 1 && v[1] == y) < 0) perimeter++;
        if (region.region.findIndex(v => v[0] == x && v[1] == y + 1) < 0) perimeter++;
        if (region.region.findIndex(v => v[0] == x && v[1] == y - 1) < 0) perimeter++;
    }

    region.perimeter = perimeter;
}

console.log(allRegions.reduce((a, x) => a + x.region.length * x.perimeter, 0));
