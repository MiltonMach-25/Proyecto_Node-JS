const express = require('express');
const router = express.Router();
const comunidadController = require('../controllers/comunidad.controller');
const verifyToken = require('../middleware/auth.middleware');

// Rutas públicas
router.get('/', comunidadController.verComunidad);
router.get('/:id/comentarios', comunidadController.verComentarios);
router.get('/grupos', comunidadController.verGrupos);

// Rutas protegidas (requieren token JWT)
router.post('/publicar', verifyToken, comunidadController.crearPublicacion);
router.post('/grupo/:id/unirse', verifyToken, comunidadController.unirse);
router.delete('/grupo/:id/salir', verifyToken, comunidadController.salir);
router.put('/:id/reacciones', verifyToken, comunidadController.reaccionar);
router.get('/mensajes/:usuarioId', verifyToken, comunidadController.verMensajes);

module.exports = router;
