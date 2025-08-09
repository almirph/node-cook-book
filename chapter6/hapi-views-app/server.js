const Hapi = require("@hapi/hapi");

const PORT = process.env.PORT || 3000;
const HOSTNAME = process.env.HOSTNAME || "localhost";

server = Hapi.server({
    port: PORT,
    host: HOSTNAME
});

server.register(require("@hapi/vision")).then(async () => {
    server.views({
        engines: {
            ejs: require("ejs"),
        },
        relativeTo: __dirname,
        path: "views"
    });

    async function initialize() {
        server.route({
            method: "GET",
            path: "/",
            handler: (request, h) => {
                return h.view("index", {
                    title: "Hapi",
                });
            },
        });
    };

    await server.start();
    console.log("Server listening on ", server.info.uri);

    await initialize();
});





