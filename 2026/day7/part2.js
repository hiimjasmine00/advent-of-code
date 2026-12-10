// X should mark the spot, but this is shaping up to be more difficult than it should.
// Does this happen every single year? Where I get stuck and have to pull out npm?
// https://adventofcode.com/2026/day/7#part2
// hiimjasmine00 December 7, 2026 6:18pm (18:18-05:00) EST

const fs = require("fs");
const path = require("path");
const { init } = require("z3-solver")
const input = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .replace(/\r/g, "")
    .split("\n")
    .filter(x => x.length > 0);

init().then(async ({ Context }) => {
    const { Real, Solver } = new Context("main");
    const solver = new Solver();
    const z3Vars = {};

    function getVars(location) {
        if (!z3Vars[location]) z3Vars[location] = [Real.const(`${location}_x`), Real.const(`${location}_y`)];
        return z3Vars[location];
    }

    for (const line of input) {
        const split = line.split(" ");
        if (line.includes("is at")) {
            const coords = split[3].split(",").map(x => parseInt(x));
            const vars = getVars(split[0]);
            solver.add(vars[0].eq(Real.val(coords[0])));
            solver.add(vars[1].eq(Real.val(coords[1])));
        }
        else if (line.includes("from")) {
            const diff = split[2].split(",").map(x => parseInt(x));
            const vars = getVars(split[0]);
            const vars1 = getVars(split[4]);
            solver.add(vars[0].eq(vars1[0].add(Real.val(diff[0]))));
            solver.add(vars[1].eq(vars1[1].add(Real.val(diff[1]))));
        }
        else if (line.includes("is between")) {
            const vars = getVars(split[0]);
            const vars1 = getVars(split[3]);
            const vars2 = getVars(split[5]);
            solver.add(vars[0].eq(vars1[0].add(vars2[0]).div(Real.val(2))));
            solver.add(vars[1].eq(vars1[1].add(vars2[1]).div(Real.val(2))));
        }
    }

    if (await solver.check() == "sat") {
        const model = solver.model();
        const X = getVars("X");
        console.log(`${parseInt(model.eval(X[0]).sexpr())},${parseInt(model.eval(X[1]).sexpr())}`);
    }
    else console.error("Z3 check failed");
});
