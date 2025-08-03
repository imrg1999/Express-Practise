const eX = require('express');
const app = eX();
const port = 3005;

app.get('/', (req,res) => {
    res.send("Hello, Welcome to the Server");
});

app.get('/:name/:id/:activity', (req,res) => {
    const name = req.params?.name;
    const id = req.params?.id;
    const activity = req.params?.activity;

    res.end(`Hello ${name}, ID no. ${id}. This is your activity report: ${activity}`)
});

app.listen(port, () => {
    console.log(`The server is listening on port no: ${port}`);
});

// Path: http://localhost:3005/Rupankar/23/You%20used%20our%20site%20for%207hrs%20last%20week