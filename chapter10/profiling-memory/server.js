const http = require("http");

const server = http.createServer((req, res) => {
    res.end("Hello Wolrd");
});

server.on("connection", () => {
    console.log("connection");
});

server.listen(3000, () => {
    console.log("Server listening on port 3000");
});