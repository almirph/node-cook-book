const fs = require("fs").promises;
const path = require("path");

const filepath = path.join(process.cwd(), "hello.txt");

function updateFile(filepath, upperContents) {
    fs.writeFile(filepath, upperContents).then(() => {
        console.log("File updated");
    }).catch((err) => {
        throw err;
    });
}

fs.readFile(filepath, "utf8").then((contents) => {
    const upperContents = contents.toUpperCase();
    console.log("File Contents:", contents);
    setTimeout(() => updateFile(filepath, upperContents), 10);
}).catch((err) => {
    return console.log(err);
});

setInterval(() => process.stdout.write("**** \n"), 1).unref();

