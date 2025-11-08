const express = require('express');
const router = express.Router();
const extrasController = require('../controllers/extras.controller');
const verifyToken = require('../middleware/auth.middleware');

// Acceder a configuraciones avanzadas
router.get('/configuracion', verifyToken, extrasController.getConfiguracion);

// Centro de ayuda y soporte
router.get('/ayuda', verifyToken, extrasController.getAyuda);

// Enviar consulta a soporte
router.post('/contacto', verifyToken, extrasController.consultaData);

// Ver políticas de privacidad
router.get('/politicas', verifyToken, extrasController.getPoliticas);

// Ver términos y condiciones
router.get('/terminos', verifyToken, extrasController.getTerminos);

// Ver actualizaciones recientes
router.get('/actualizaciones', verifyToken, extrasController.getActualizaciones);

module.exports = router;
