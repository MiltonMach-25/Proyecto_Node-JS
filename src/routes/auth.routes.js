const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const verifyToken = require('../middleware/auth.middleware');

// Rutas públicas
router.post('/registro', authController.registrar);
router.post('/login', authController.login);
router.post('/recuperar', authController.recuperar);

// Rutas protegidas
router.post('/logout/:id', verifyToken, authController.logout);
router.get('/verificar/:id', verifyToken, authController.verificar);
router.get('/token/:id', verifyToken, authController.token);
router.get('/dispositivos/:id', verifyToken, authController.dispositivos);
router.delete('/desvincular/:id', verifyToken, authController.desvincular);

module.exports = router;
