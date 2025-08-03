const app = express();
const port = 3000; // app port

// how we attach middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// routing
app.get('/', (req, res) => {
    const userData = {
        id: 1,
        name: "dev",
        email: 'dev@gmail.com'
    };

    res.json({
        status: true,
        data: userData
    });
});

app.get('/greet', (req, res) => {
    const id = req.query?.id;

    console.log(id);

    res.end('hi');
});

app.post('/login', (req, res) => {
    const requestBody = req.body;

    const email = requestBody.email;
    const password = requestBody.password;

    console.log("email --->", email);
    console.log("password --->", password);

    res.json({
        status: true,
        data: {
            jwtToken: 'sdfsdfdsfsdf'
        }
    });
});

// server started here
app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
