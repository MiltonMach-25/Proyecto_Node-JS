const express = require('express');
const router = express.Router();
const estadisticasController = require('../controllers/estadisticas.controller');
const verifyToken = require('../middleware/auth.middleware');

// Rutas protegidas con token JWT
router.get('/estres', verifyToken, estadisticasController.getEstres);
router.get('/usuarios', verifyToken, estadisticasController.getUsuarios);
router.get('/usuario/:id', verifyToken, estadisticasController.getUsuario);
router.get('/globales', verifyToken, estadisticasController.getGlobales);

// Reportes
router.post('/reportes/nuevo', verifyToken, estadisticasController.crearReporte);
router.put('/reportes/:id/editar', verifyToken, estadisticasController.editarReporte);
router.delete('/reportes/:id/eliminar', verifyToken, estadisticasController.eliminarReporte);
router.get('/reportes/:id/detalles', verifyToken, estadisticasController.getReporte);
router.get('/reportes/descargar/:id', verifyToken, estadisticasController.descargarReporte);

module.exports = router;
