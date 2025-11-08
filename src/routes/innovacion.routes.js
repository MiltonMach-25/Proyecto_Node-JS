const express = require('express');
const router = express.Router();
const innovacionController = require('../controllers/innovacion.controller');
const verifyToken = require('../middleware/auth.middleware');

// Viajes de bienestar
router.get('/viajes-bienestar', verifyToken, innovacionController.viajesBienestar);

// Experiencias VR
router.get('/experiencias-vr', verifyToken, innovacionController.experienciasVR);

// Asistente IA personalizado
router.get('/asistente-ia/:userId', verifyToken, innovacionController.asistenteIA);

// Nuevas funciones
router.get('/nuevas-funciones', verifyToken, innovacionController.nuevasFunciones);

// Laboratorio de innovación (envío de ideas)
router.post('/laboratorio', verifyToken, innovacionController.laboratorio);

module.exports = router;