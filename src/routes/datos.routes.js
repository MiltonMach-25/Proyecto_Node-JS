const express = require('express');
const router = express.Router();
const datosController = require('../controllers/datos.controller');
const verifyToken = require('../middleware/auth.middleware');

// Endpoints protegidos con token JWT
router.get('/', verifyToken, datosController.listarDatos);
router.post('/subir', verifyToken, datosController.subirDatos);
router.put('/:id/editar', verifyToken, datosController.editarDato);
router.delete('/:id/eliminar', verifyToken, datosController.deleteDato);
router.get('/analisis/:id', verifyToken, datosController.getAnalisis);
router.get('/ritmo/:id', verifyToken, datosController.getRitmo);
router.get('/comparar/:id', verifyToken, datosController.compararDatos);
router.get('/tendencias/:id', verifyToken, datosController.getTendencias);
router.get('/recomendaciones/:id', verifyToken, datosController.getRecomendaciones);
router.get('/exportar/:id', verifyToken, datosController.exportarDatos);

module.exports = router;
