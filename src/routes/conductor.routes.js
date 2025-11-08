// routes/conductor.routes.js
const express = require('express');
const router = express.Router();
const conductorController = require('../controllers/conductor.controller');
const verifyToken = require('../middleware/auth.middleware');


// Rutas protegidas (requieren token JWT)
router.get('/estado/:id', verifyToken, conductorController.getEstado);
router.get('/historial/:id', verifyToken, conductorController.getHistorial);
router.put('/configuracion/:id', verifyToken, conductorController.actualizarConfiguracion);
router.post('/activacion/:id', verifyToken, conductorController.activarModo);
router.get('/descanso/:id', verifyToken, conductorController.getDescanso);
router.get('/ruta-segura', verifyToken, conductorController.getRutaSegura);

module.exports = router;