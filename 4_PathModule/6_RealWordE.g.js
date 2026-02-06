const path = require('path')
const fs = require('fs')

const filepath = path.join(__dirname,'filetest.txt');
fs.writeFileSync(filepath,"Hello fromm path Module")
const data = fs.readFileSync(filepath,'utf-8')
console.log(data);
