async function routes(fastify) {
    fastify.get("/", async (request, reply) => {
        return { message: "Hello Wolrd!" };
    });
}

module.exports = routes;