const fs = require('fs')

fs.unlink('hallowin.txt',(err)=>{
    if(err){
        console.log("Fs errrpr:",err);
        
    }else{
        console.log("Fs Deleted SuccesFully");
        
    }
})