// 1. WriteFile Async Method
const fs = require('fs')
fs.writeFile('hallowin.txt','this is Halloween file welcomr from Nodejs',(err)=>{
    if(err){
        console.log("File Errror:",err);
    }else{
        console.log("File SuccesFully Created");
        
    }
})
