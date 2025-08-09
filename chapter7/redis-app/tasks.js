const redis = require("redis");
const client = redis.createClient();

client.connect().then(() => {

    const task = process.argv[2];

    client.on("error", (err) => {
        console.log("Error:", err)
        client.quit();
    });

    if (!task) {
        listTasks();
    } else {
        addTask(task);
    }

    function addTask(task) {
        const key = `Task: ${Math.random(), toString(32).replace(".", '')}`;
        client.hSet(key, {
            task
        });
        listTasks();
    }

    function listTasks() {
        client.keys("Task:*", (keys) => {
            if (err) throw err;
            keys.forEach(key => {
                client.hGetAll(key, (err, task) => {
                    if (err) throw err;

                    console.log(task);
                })
            });
        }).then(async (keys) => {
            console.log(keys);
            keys.forEach(async (key) => {
                await client.hGetAll(key).then(async response => {
                    console.log(response.task);
                })
            });
            client.quit();
        }).catch((err, val) => {
            console.log(err, val)
        })
    }
})
