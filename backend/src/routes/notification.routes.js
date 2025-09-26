const router = require('express').Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { upcoming, sendReminder } = require('../controllers/notification.controller');

router.use(requireAuth);
router.get('/upcoming', upcoming);
router.post('/send', sendReminder);

module.exports = router;


