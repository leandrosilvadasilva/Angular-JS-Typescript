const express = require('express')

const app = express()
const PORT = 3000

app.get('/', (req, res) =>{
    console.log("Entrou aqui!")
    res.send("Hello World 123")
})

app.listen(PORT, () =>{
    console.log(`App online na porta ${PORT}`)
})
