const router = require('express').Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { completionRate, productivityHeatmap, habitStreaks, reports } = require('../controllers/analytics.controller');

router.use(requireAuth);
router.get('/completion-rate', completionRate);
router.get('/heatmap', productivityHeatmap);
router.get('/habit-streaks', habitStreaks);
router.get('/reports', reports);

module.exports = router;


