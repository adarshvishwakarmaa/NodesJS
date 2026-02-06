import express from 'express'

const app = express()
const PORT = 3000

app.use(express.json())

const workers = [
    {
        id:1,
        name:"Ram",
        age:21,
        location:"Kandivali"
    },
        {
        id:2,
        name:"Krishna",
        age:28,
        location:"Goregaon"
    },
        {
        id:3,
        name:"Shiv",
        age:24,
        location:"Malad"
    },
        {
        id:4,
        name:"Radha",
        age:20,
        location:"Andheri"
    },
]

app.get('/workers',(req,res)=>{
    res.json(workers);
})

app.post('/workers',(req,res)=>{
    const newWorker = {id:Date.now(),...req.body}
    workers.push(newWorker)
    res.status(200).json(newWorker)
})

app.put('/workers/:id',(req,res)=>{
    const workerId = parseInt(req.params.id);
    const index = workers.findIndex(worker =>worker.id ===workerId)

    if(index === -1){
        return res.status(404).json({message:'User not Found'});

    }

    workers[index] = {id:workerId,...req.body}
    res.json(workers[index])
})


app.delete('/workers/:id',(req,res)=>{
    const workerId = parseInt(req.params.id);
    const index = workers.findIndex(worker =>worker.id ===workerId)

    if(index === -1){
        return res.status(404).json({message:'User not Found'});

    }

    workers.splice(index,1)
    res.json({message:'User deleted successfully'})
})

app.listen(PORT,()=>{
    console.log(`Server running on http://localhost:${PORT}`);
    
})