import express from 'express'
const app = express()
const PORT = 3200;

app.use(express.json())

app.get('/',(req,res)=>{
    res.send("Hello From Home Page")
})

app.get('/about',(req,res)=>{
    res.send("Hello from Prdouct PAgr")
})

app.get('/product',(req,res)=>{
    const {item} = req.query
    res.send(`Your Produict is: ${item}`);
})

app.post('/employe',(req,res)=>{
    const {name,email,age,gender} = req.body
    res.send(`Your name is ${name} with Email ${email} with age ${age} and Gender ${gender} Created Succesfully`)
})


app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
    
})