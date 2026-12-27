require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/todo';
const PORT = process.env.PORT || 4000;

// MongoDB Connection
mongoose.connect(MONGO_URI)
    .then(() => console.log("DB Connected!"))
    .catch((err) => console.log(err));

app.get('/', (req, res) => {
    res.json({ status: 'ok', service: 'todo-list-backend' });
});

const authRoutes = require('./Routes/authRoutes');
const todoRoutes = require('./Routes/todoRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/todos', todoRoutes);

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Server Started on port ${PORT}`);
    });
}

module.exports = app;
