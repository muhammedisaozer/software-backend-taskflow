const express = require('express');
const controller = require('../controllers/taskController');
const validateTask = require('../middleware/validateTask');

const router = express.Router();

router.get('/search', controller.searchTasks);
router.get('/assignee/:name', controller.getTasksByAssignee);

router.get('/', controller.getTasks);
router.post('/', validateTask(false), controller.createTask);
router.get('/:id', controller.getTaskById);
router.put('/:id', validateTask(true), controller.updateTask);
router.patch('/:id', validateTask(true), controller.updateTask);
router.delete('/:id', controller.deleteTask);

module.exports = router;
