const fs = require('fs')


// 1. readFile Async Method
fs.readFile('./3_File System/content.txt','utf8',(err,data)=>{
     if(err){
        console.log("error in Fs:",err);
    }else{
        console.log("Async File Content data:",data);
        
    }
})

// 2.readFile Sync Method
const collectData = fs.readFileSync('./3_File System/content.txt','utf8')
console.log( " Sync File data:",collectData);




