const fs = require("fs");
const file = "./file.txt";
const moment = require("moment");

fs.watchFile(file, (current, previous) => {
    const time = moment().format("MMMM Do YYYY, h:mm:ssa");
    return console.log(`${file} updated ${(time)}`);
});