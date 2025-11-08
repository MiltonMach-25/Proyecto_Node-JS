const express = require('express');
const router = express.Router();
const blogController = require('../controllers/blog.controller');
const verifyToken = require('../middleware/auth.middleware');

// Ver todos los artículos (ruta pública)
router.get('/', blogController.verArticulos);

// Crear nuevo artículo (requiere token)
router.post('/nuevo', verifyToken, blogController.crearArticulo);

// Editar artículo existente (requiere token)
router.put('/:id/editar', verifyToken, blogController.editarArticulo);

// Eliminar artículo (requiere token)
router.delete('/:id/eliminar', verifyToken, blogController.eliminarArticulo);

// Ver categorías (ruta pública)
router.get('/categorias', blogController.verCategorias);

// Ver comentarios (ruta pública)
router.get('/comentarios', blogController.verComentarios);

module.exports = router;
