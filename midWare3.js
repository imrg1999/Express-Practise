const midW = require ('express');
const mW = midW();
const port = 3000;

mW.use(function (req,res,next) {
    console.log("Middleware has allowed you");
    next();
});

mW.use('/users/:id',function (req,res,next) {
    if(Number(req.params?.id) <3) {
        return res.status(403).send("BLOCKED")
    }
    else{next();}
});

mW.get('/', (req,res) => {
    res.send("This is Home Page");
});

mW.get('/users',(req,res)=> {
    res.send({message: "This is the Users Page"})
});

mW.get('/users/:id',(req,res)=> {
    const id = req.params?.id;
    res.send(`Welcome Id no: ${id}`)
});

mW.listen(port,()=> {
    console.log(`Server is listening on Port no. ${port}`);   
});