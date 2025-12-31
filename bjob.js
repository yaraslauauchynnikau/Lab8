const bcrypt = require('bcrypt');

const passwords = Array(13).fill("JovanniHadBeenThere");

passwords.forEach((pw, index) => {
    console.time(`Password_${index}`);
    bcrypt.hash(pw, 10).then(
        () => { console.timeEnd(`finished password_${index}`)
    })
})