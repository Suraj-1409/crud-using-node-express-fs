const express = require('express');
const { notFoundPage } = require('../controller/notFoundController');
const router = express.Router();

router.get('/', notFoundPage);

module.exports = router;