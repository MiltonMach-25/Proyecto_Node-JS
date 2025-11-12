const express = require('express');
const router = express.Router();
const contentController = require('../controllers/content.controller');
const verifyToken = require('../middleware/auth.middleware');

router.get('/', verifyToken, contentController.getAll);

module.exports = router;
