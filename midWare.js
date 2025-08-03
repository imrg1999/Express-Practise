const express = require ('express');
const app = express();
const port = 3121;

app.get('/test/:id',midWare, (req,res) => {
    console.log(req.params?.id);
    res.send({message:"You have reached the Server"})
});

function midWare(req,res,next){
    if(req.params?.id<10) {
        res.send({message: "BLOCKED"})
    } else {
        next();
    }
}
//if the id is less than 10 middleman won't let it reach the end-point
app.listen(port, () => {
    console.log("server is ON")
})