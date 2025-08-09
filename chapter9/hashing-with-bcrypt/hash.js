const bcrypt = require("bcrypt");

const passworld = process.argv[2];

const saltRounds = 10;

bcrypt.hash(passworld, saltRounds, (err, hash) => {
    console.log(hash);
});