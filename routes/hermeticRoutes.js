const express = require('express');
const router = express.Router();
const entropyController = require('../controllers/entropyController');

router.post('/defy-thermodynamics', entropyController.processIsolationStream);

module.exports = router;