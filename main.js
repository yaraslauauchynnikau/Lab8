const fetchData = require('./fetchM');
const sortString = require('./sortM');
const fsUtil = require('./fjob');

async function run() {
    const users = await fetchData('https://jsonplaceholder.typicode.com/users');

    if (users.data.length > 0) {
        const sortedNames = users.data.map(user => user.name).sort((a, b) => a.localeCompare(b));
        const sortedEmails = users.data.map(user => user.email).sort((a, b) => a.localeCompare(b));

        fsUtil.createDir('users');
        fsUtil.writeFile('users/names.txt', sortedNames.join('\n'));
        fsUtil.writeFile('users/snails.txt', sortedEmails.join('\n'));

        console.log("Data stolen successfully");
    }
}


run();