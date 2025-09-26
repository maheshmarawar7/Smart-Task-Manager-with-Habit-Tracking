const router = require('express').Router();
const { requireAuth } = require('../middleware/auth.middleware');
const { suggestTime } = require('../controllers/suggestion.controller');

router.use(requireAuth);
router.get('/', suggestTime);

module.exports = router;


