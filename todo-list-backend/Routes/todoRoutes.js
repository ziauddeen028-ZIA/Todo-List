const express = require('express');
const router = express.Router();

const auth = require('../middleware/authMiddleware');

const { createTodo, updateTodo, getTodo, deleteAllTodos, deleteTodo } = require('../controllers/todoControllers');

// Protected Routes

router.post('/', auth, createTodo);

router.get('/', auth, getTodo);

router.put('/:id', auth, updateTodo);

router.delete('/:id', auth, deleteTodo);

router.delete('/', auth, deleteAllTodos);

module.exports = router;