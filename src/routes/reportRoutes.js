const express = require('express');
const controller = require('../controllers/reportController');

const router = express.Router();

router.get('/completed', controller.completedReport);
router.get('/pending', controller.pendingReport);
router.get('/summary', controller.summaryReport);

module.exports = router;
