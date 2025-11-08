const express = require('express');
const router = express.Router();
const reportesController = require('../controllers/reportes.controller');
const verifyToken = require('../middleware/auth.middleware');

// Rutas protegidas con token
router.post('/nuevo', verifyToken, reportesController.nuevo);
router.put('/:id/editar', verifyToken, reportesController.editar);
router.delete('/:id/eliminar', verifyToken, reportesController.eliminar);
router.get('/:id/detalles', verifyToken, reportesController.detalles);
router.get('/descargar/:id', verifyToken, reportesController.descargar);

module.exports = router;
