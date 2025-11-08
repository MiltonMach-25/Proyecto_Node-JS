const express = require('express');
const router = express.Router();
const eventoController = require('../controllers/eventos.controller');
const verifyToken = require('../middleware/auth.middleware');

// Rutas protegidas con token JWT
router.get('/', verifyToken, eventoController.listarEventos);
router.post('/nuevo', verifyToken, eventoController.crearEvento);
router.put('/:id/editar', verifyToken, eventoController.editarEvento);
router.delete('/:id/eliminar', verifyToken, eventoController.eliminarEvento);
router.post('/:id/inscribirse', verifyToken, eventoController.inscribirse);
router.delete('/:id/cancelar', verifyToken, eventoController.cancelarInscripcion);
router.get('/calendario', verifyToken, eventoController.getCalendario);

module.exports = router;
