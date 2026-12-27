require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/todo';
const PORT = process.env.PORT || 4000;

// MongoDB Connection
mongoose.connect(MONGO_URI)
    .then(() => console.log("DB Connected!"))
    .catch((err) => console.log(err));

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
