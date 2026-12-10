// This is when I realized my approach was not the best, so I took a bit more from Valalol's code and implemented it in my code.
// Unsurprisingly, it worked perfectly. I'm happy with the result, but I'm not happy with the time it took me to get here.
// I also tweaked the part 1 solution to use the same approach as part 2, and it worked perfectly as well.
// https://github.com/Valalol/Advent-of-Code/blob/main/2024/Day12/part2.js
// hiimjustin000 December 18, 2024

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

for (const region of allRegions) {
    let perimeter = 0;
    for (const [x, y] of region.region) {
        if (region.region.findIndex(v => v[0] == x + 1 && v[1] == y) < 0 &&
            (region.region.findIndex(v => v[0] == x && v[1] == y + 1) < 0 || region.region.findIndex(v => v[0] == x + 1 && v[1] == y + 1) >= 0)) perimeter++;
        if (region.region.findIndex(v => v[0] == x - 1 && v[1] == y) < 0 &&
            (region.region.findIndex(v => v[0] == x && v[1] == y - 1) < 0 || region.region.findIndex(v => v[0] == x - 1 && v[1] == y - 1) >= 0)) perimeter++;
        if (region.region.findIndex(v => v[0] == x && v[1] == y + 1) < 0 &&
            (region.region.findIndex(v => v[0] == x - 1 && v[1] == y) < 0 || region.region.findIndex(v => v[0] == x - 1 && v[1] == y + 1) >= 0)) perimeter++;
        if (region.region.findIndex(v => v[0] == x && v[1] == y - 1) < 0 &&
            (region.region.findIndex(v => v[0] == x + 1 && v[1] == y) < 0 || region.region.findIndex(v => v[0] == x + 1 && v[1] == y - 1) >= 0)) perimeter++;
    }

    region.perimeter = perimeter;
}

console.log(allRegions.reduce((a, x) => a + x.region.length * x.perimeter, 0));
