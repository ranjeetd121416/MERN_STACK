require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')   // ✅ ADD THIS

const workoutRoutes = require('./routes/workouts')

const app = express()

// middleware
app.use(cors())               // ✅ ADD THIS
app.use(express.json())

app.use((req, res, next) => {
    console.log(`${req.path} ${req.method}`);
    next();
});

// routes
app.use('/api/workouts', workoutRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Hello World' });
});

// connect to DB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        app.listen(process.env.PORT, () => {
            console.log('Connected to DB & server running 🚀')
        })
    })
    .catch((err) => {
        console.log(err)
    })