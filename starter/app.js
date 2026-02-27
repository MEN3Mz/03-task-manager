require('dotenv').config();

const express = require('express');
const app = express();
const port = 3000;
const tasksRouter = require('./router/tasks');


const connectDB = require('./db/connect');


app.use(express.json());


app.use('/api/v1/tasks', tasksRouter);

app.get('/', (req, res) => {
    res.send('Hello World!');
});

const start = async() => {
    try {
        await connectDB(process.env.MONGO_URI);
        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error('Error starting server:', error);

    }
}

start();