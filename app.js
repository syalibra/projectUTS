const express = require('express')
const port = 8000

const app = express()
app.use(express.json())

const tasks = [
{
        "id" : 1,
        "kegiatan" : "badminton",
        "tempat" : "GOR kamojan"
     },
    {
        "id" : 2,
        "kegiatan" : "footbal",
        "tempat" : "stadion"
    },
    {
        "id" : 3,
        "kegiatan" : "esport mobile legends",
        "temapt" : "auditorium kampus"
    }
]

// HTTP Verb Get
app.get('/tasks', (req, res)=>{
    res.status(200).json({
        "total" : tasks.length,
        "data" : tasks,
        "note" : "All tasks list"
    })
})

app.get('/tasks/:id', (req, res)=>{
    let id_tasks = parseInt(req.params.id)
    let result = tasks.filter(s => s.id === id_tasks)

    if (result == 0){
        return res.status(400).json({
            status : "Data not found"
        })
    }

    res.status(200).json({
        message : "tasks Found",
        data : result
    })
})

app.post('/tasks', (req, res)=>{
    const{kegiatan, tempat} = req.body
    if (!kegiatan || !tempat){
        return res.status(400).json({
            message : "& Prodi Required"
        })
    }

    const newtasks = {
        "id" : tasks.length + 1,
        "kegiatan" : kegiatan,
        "tempat" : tempat
    }

    tasks.push(newtasks)
    res.status(200).json({
        message : "Succesfull adding data"
    })
})

app.delete('/tasks/:id', (req, res)=>{
    let idtasks = parseInt(req.params.id)
    let findid = tasks.findIndex(s=> s.id===idtasks)
    if(findid == -1){
        return res.status(400).json({
            message : "Not Found"
        })
    }

    tasks.splice(findid,1)
    res.status(200).json({
        message : "delete is successfull",
        data : tasks
    })
})

app.put('/tasks/:id', (req, res)=>{
    const idtasks = parseInt(req.params.id)
    const{kegiatan, tempat} = req.body
    let findid = tasks.find(s => s.id===idtasks)
    if(!findid){
        return res.status(400).json({
            message : "Not Found"
        })
    }

    if (kegiatan) findid.kegiatan = kegiatan
    if (tempat) findid.tempat = tempat
    res.status(200).json({
        message : "Success",
        data : findid
    })
})

app.listen(port,()=>{
    console.log(`Server Run at http://localhost:${port}`);
})