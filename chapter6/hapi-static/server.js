const Hapi = require("@hapi/hapi");
const path = require("path");

const PORT = process.env.PORT || 3000;
const HOSTNAME = process.env.HOSTNAME || "localhost";

const server = Hapi.server({
    port: PORT,
    host: HOSTNAME
});

server.register(require("@hapi/inert")).then(async () => {
    const initialize = async () => {
        server.route({
            method: "GET",
            path: "/",
            handler: { file: path.join(__dirname, "files/file.txt") },
        });
    };

    await server.start();
    console.log("Server listening on ", server.info.uri);

    await initialize()
})





