const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const verifyToken = require('../middleware/auth.middleware');

// Rutas protegidas por token
router.get('/', verifyToken, userController.listarUsuarios);
router.get('/:id', verifyToken, userController.perfilUsuario);
router.put('/:id', verifyToken, userController.actualizarUsuario);
router.delete('/:id', verifyToken, userController.eliminarUsuario);
router.get('/:id/preferencias', verifyToken, userController.verPreferencias);
router.put('/:id/notificaciones', verifyToken, userController.configurarNotificaciones);
router.get('/:id/conexiones', verifyToken, userController.verConexiones);
router.put('/:id/estado', verifyToken, userController.cambiarEstado);

module.exports = router;
