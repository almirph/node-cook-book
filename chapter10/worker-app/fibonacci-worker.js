const {
    Worker,
    isMainThread,
    parentPort,
    workerData
} = require("worker_threads");

const n = 10;

const fibonacci = (n) => {
    let a = 0, b = 1, next = 1, i = 2;
    for (i; i <= n; i++) {
        next = a + b;
        a = b;
        b = next;
    }

    console.log(`The Fibonacci number at position ${n} is ${next}`);
}

if(isMainThread) {
    const worker = new Worker(__filename, {
        workerData: n,
    });

    worker.on("message", (msg) => {
        msg && console.log(`The Fibonacci number at position ${n} is ${msg}`)
    });

    console.log("...");
} else {
    parentPort.postMessage(fibonacci(workerData));
}