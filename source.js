require ('dotenv').config()

console.log("Info from .env");
console.log(`Name: ${process.env.NAME}`);
console.log(`Surname: ${process.env.SURNAME}`);
console.log(`Group: ${process.env.GROUP_NUMBER}`);
console.log(`Number: ${process.env.LIST_NUMBER}`);
