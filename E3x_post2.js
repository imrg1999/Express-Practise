const Ex = require('express');
const app = Ex();
const port = 3000;

app.use(Ex.json());

app.get('/',(req,res) => {
    res.send({message: "Welcome to Homepage!"});
});

app.get('/products',(req,res) => {
    res.send({message: "Products Page"});
})

app.post('/products',(req,res) => {
    console.log(req.body);
    res.send("Post request");
});

app.listen(port,() => {
    console.log("Server is ON");
    
})