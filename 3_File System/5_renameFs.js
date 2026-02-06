const fs = require('fs')

fs.rename('./3_File System/content.txt','test.txt',(err)=>{
    if(err){
        console.log("Fs errrpr:",err);
        
    }else{
        console.log("Fs Rename SuccesFully");
        
    }
})