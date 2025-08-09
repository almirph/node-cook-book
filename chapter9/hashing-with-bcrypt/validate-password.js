const passworld = process.argv[2];
const hash = process.argv[3];
const bcrypt = require("bcrypt");

bcrypt.compare(passworld, hash).then((res) => {
    console.log(res);
}).catch((err) => {
    console.log(err.message);
});