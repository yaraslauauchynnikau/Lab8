const fs = require('fs');
const path = require('path')

const writeFile = (path, content) => fs.writeFileSync(path, content);

const readFile = (path) => fs.readFileSync(path, 'utf-8');

const updateFile = (path, content) => fs.writeFileSync(path, content);

const formatFile = (path) => fs.writeFileSync(path, '');

const cleanFile = (path) => {
    let insides = readFile(path);
    insides = insides.replace(/[0-9]/g, '').toLowerCase();
    writeFile(path, insides);
};

const copyFile = (src, dest) => fs.copyFileSync(src, dest);

const createDir = (path) => !fs.existsSync(path) && fs.mkdirSync(path);     //mkdir uoba

const deleteDir = (path) => fs.rmSync(path, { reqursive: true, force: true});   //rm uoba

const ls = (dir = '.') => {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        if (file !== 'node_modules' && !file.startsWith('.')) {
            const fullPath = path.join(dir, file);
            console.log(fullPath);
            if (fs.statSync(fullPath).isDirectory()) listFiles(fullPath);
        }
    });
};

module.exports = { writeFile, readFile, updateFile, formatFile, cleanFile, copyFile, createDir, deleteDir, ls };