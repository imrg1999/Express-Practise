const eXp = require('express');
const app = eXp();
const port = 3113;

app.get('/', (req,res) => {
    res.json({
        message: "Welcome!"
    });
})

app.get('/users',(req,res) => {
    const userName = req.query?.userName;
    const userId = req.query?.userId;
    res.send(`Hi ${userName}: Welcome to the server as ${userId}`)
});

app.listen(port, ()=> {
    console.log(`server is listening on port no. ${port}`);
    
});

// Path: http://localhost:3113/users?userName=Rupankar&userId=imrg