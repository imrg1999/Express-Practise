const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req,res) => {
    res.json({
        name : "Rupankar",
        surName: "Ghosh",
    })
});

app.get('/greet/:name/:id/:history', (req,res) => {
    const name = req.params?.name;
    const id = req.params?.id;
    const history = req.params?.history
    res.send(`Hi, ${name}, your id num is ${id}. you ${history}`);
})
//path : http://localhost:3000/greet/Rupankar/23

app.listen(port, (req,res) => {
    console.log(`The server is active at Port no.: ${port}`);
    
})