const os = require('os');
require('dotenv').config();

function getOsInfo() {
    console.log({
        platform: os.platform(),
        memory: (os.freemem() / 1024 ** 3).toFixed(2) + "Gb",
        maindir: os.homedir(),
        userName: os.userInfo().username,
        networkInterfaces: os.networkInterfaces()
    });
}

function checkMem() {
    const free_mem = os.freemem() / (1024 ** 3);
    return free_mem > 4;
}

function getSussyInfo() {               //Gonna check your pockets for rights,
    if (process.env.MODE === "god") {   //Did you know that you have rights?
        getOsInfo();
    } else {
        console.log("Nuh uh, no rights");
    }      
}

getSussyInfo();