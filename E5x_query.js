const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req,res) => {
    res.send({
        idNo: 23,
        userName: "Rupankar",
    });
})

app.get('/user', (req,res) => {
    const id = req.query?.id;
    const userName = req.query?.userName;

    console.log(id);
    console.log(userName);

    res.send(`Hi ${id}: ${userName}`);
    
})

app.listen(port, () => {
    console.log(`Server is active at localhost: ${port}`);
    
})