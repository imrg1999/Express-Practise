const express = require ('express');
const app = express();
const port = 3000;

// app.get('/', (req,res) => {
//     res.send("Hello Express JS!!");
// })
app.get('/', (req,res) => {
    res.json({message : "eXpress Framework"});
})

app.listen(port, () => {
    console.log(`The server is accessible via localhost: ${port}`);
});

