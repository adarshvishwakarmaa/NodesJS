const os = require('os')
console.log(os.platform());
console.log(os.freemem());

const Multi = require('./2_localModule')
console.log(Multi(2,10));


