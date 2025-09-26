const router = require('express').Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { listTasks, createTask, updateTask, deleteTask, markComplete } = require('../controllers/task.controller');

router.use(requireAuth);
router.get('/', listTasks);
router.post('/', createTask);
router.patch('/:id', updateTask);
router.delete('/:id', deleteTask);
router.post('/:id/complete', markComplete);

module.exports = router;


