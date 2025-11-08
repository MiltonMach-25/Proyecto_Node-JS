const express = require('express');
const router = express.Router();
const relaxController = require('../controllers/relax.controller');
const verifyToken = require('../middleware/auth.middleware');

// Ejercicios
router.get('/ejercicios', verifyToken, relaxController.verEjercicios);
router.post('/ejercicios/nuevo', verifyToken, relaxController.nuevoEjercicio);
router.put('/ejercicios/:id/editar', verifyToken, relaxController.editarEjercicio);
router.delete('/ejercicios/:id/eliminar', verifyToken, relaxController.eliminarEjercicio);

// Música y meditaciones
router.get('/musica', verifyToken, relaxController.verMusica);
router.get('/meditaciones', verifyToken, relaxController.verMeditaciones);
router.get('/respiracion', verifyToken, relaxController.verRespiracion);

// Reto y sesiones
router.get('/reto-30dias', verifyToken, relaxController.verReto30Dias);
router.get('/sesiones/:id', verifyToken, relaxController.verSesiones);
router.post('/sesiones/crear', verifyToken, relaxController.crearSesion);

module.exports = router;
