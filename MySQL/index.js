const express = require('express')
const users = require('./dummy.json')
const app = express()

const PORT = 2020;

app.get('/users',(req,res)=>{
    return res.json(users)
})

app.get('/users/:id',(req,res)=>{
   const id = Number(req.params.id)
   const user = users.find((user)=>user.id===id)
   return res.json(user)
})
app.listen(PORT, ()=> console.log(`localhost Started:${PORT}`));
