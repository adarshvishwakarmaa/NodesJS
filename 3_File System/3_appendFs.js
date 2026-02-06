const fs = require('fs')
fs.appendFile('hallowin.txt','\n I love to play crickert  \nI Am Software Dev',(err)=>{
   if(err){
    console.log("Fs error:",err)
   }else{
    console.log("Fs Append Succesfully");
    
   }
})