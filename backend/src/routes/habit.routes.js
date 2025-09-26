const router = require('express').Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { listHabits, createHabit, completeHabit } = require('../controllers/habit.controller');

router.use(requireAuth);
router.get('/', listHabits);
router.post('/', createHabit);
router.post('/:id/complete', completeHabit);

module.exports = router;


