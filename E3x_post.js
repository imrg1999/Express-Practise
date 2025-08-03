const express = require ('express');
const app = express();
const students = require('./studentData');
const port = 3000;

app.use(express.json());

app.get('/', (req,res) => {
res.send("Hello Express JS!!");
})

app.get('/api/students', (req,res) => {
    res.json (students);
})

app.post('/api/students', (req,res) => {
    console.log(req.body);
    // req.body to send large amount of data from client to server
    res.send ("students POST req");
})

app.listen(port, () => {
    console.log("Server is active");
    
})