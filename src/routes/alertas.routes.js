const express = require('express');
const router = express.Router();
const alertasController = require('../controllers/alertas.controller');
const verifyToken = require('../middleware/auth.middleware');

// Crear alerta (protegido)
router.post('/', verifyToken, alertasController.crearAlerta);

// Resolver alerta (protegido)
router.put('/:id/resolver', verifyToken, alertasController.resolverAlerta);

// Eliminar alerta (protegido)
router.delete('/:id', verifyToken, alertasController.eliminarAlerta);

// Ver historial (protegido)
router.get('/historial/:userId', verifyToken, alertasController.verHistorial);

module.exports = router;
