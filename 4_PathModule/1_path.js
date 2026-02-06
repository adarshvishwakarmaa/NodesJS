const path = require('path');
const filepath = 'C:\\Backend\\hallowin.txt'
console.log(path.basename(filepath));
console.log(path.basename(filepath,".txt"));
console.log(path.dirname(filepath));
console.log(path.extname(filepath));
