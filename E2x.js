const express = require ('express');
const app = express();
const students = require('./studentData');
const port = 3000;

app.get('/', (req,res) => {
res.send("Hello Express JS!!");
})

app.get('/students', (req,res) => {
    res.json (students);
})

app.listen(port, () => {
    console.log("Server is active");
    
})