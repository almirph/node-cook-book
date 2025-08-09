const Hapi = require("@hapi/hapi");

const PORT = process.env.PORT || 3000;
const HOSTNAME = process.env.HOSTNAME || "localhost";

const server = Hapi.server({
    port: PORT,
    host: HOSTNAME
});

const initialize = async () => {
    server.route({
        method: "GET",
        path: "/",
        handler: (request, h) => {
            return "Welcome to Hapi";
        },
    });
};

server.start();
console.log("Server listening on ", server.info.uri);

initialize()



