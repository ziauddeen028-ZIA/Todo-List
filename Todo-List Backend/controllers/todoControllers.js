const todoModel = require('../models/Todo');

const createTodo = async (req, res) => {
    const { task, completed = false } = req.body;
    if (!task || !task.trim()) {
        return res.status(400).json({ message: "Task cannot be empty" });
    }
    try {
        const newTodo = new todoModel({ task: task.trim(), completed, user: req.user.userId });
        await newTodo.save();
        res.status(201).json(newTodo);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};

const getTodo = async (req, res) => {
    try {
        const todoMemory = await todoModel.find({
            user: req.user.userId
        }).sort({ createdAt: -1 });
        res.json(todoMemory);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};

const updateTodo = async (req, res) => {
    try {
        const { task, completed } = req.body;
        const id = req.params.id;
        const updateFields = {};
        if (task !== undefined) {
            if (!task.trim()) {
                return res.status(400).json({ message: "Task cannot be empty" });
            }
            updateFields.task = task.trim();
        }
        if (completed !== undefined) {
            updateFields.completed = completed;
        }

        const updatedTodo = await todoModel.findOneAndUpdate(
            {
                _id: id,
                user: req.user.userId
            },
            updateFields,
            { new: true }
        );

        if (!updatedTodo) {
            return res.status(404).json({ message: "Todo Not Found" });
        }
        res.json(updatedTodo);
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};

const deleteTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const del = await todoModel.findOneAndDelete({
            _id: id,
            user: req.user.userId
        });
        if (!del) {
            return res.status(404).json({
                message: "Todo Not Found"
            });
        }
        res.status(204).end();
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};

const deleteAllTodos = async (req, res) => {
    try {
        await todoModel.deleteMany({
            user: req.user.userId
        });
        res.status(204).end();
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createTodo, updateTodo, getTodo, deleteAllTodos, deleteTodo };
