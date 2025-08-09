const benchmark = require("benchmark");

const slow = require("./slow");
const loop = require("./loop");
const sumOfSquares = require('./slow');
//const sumOfSquares = require;
const suite = new benchmark.Suite();
const maxNumber = 100;
sumOfSquares()

suite.add("slow", function () {
    slow(maxNumber);
})

suite.add("loop", function () {
    loop(maxNumber);
})

suite.on("complete", printResults);
suite.run();

function printResults() {
    this.forEach(benchmark => {
        console.log(benchmark.toString());
    });
    console.log("Fastes implementation is", this.filter("fastest")[0]?.name)
}

