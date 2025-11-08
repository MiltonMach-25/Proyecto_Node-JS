const express = require('express');
const router = express.Router();
const marketplaceController = require('../controllers/marketplace.controller');
const verifyToken = require('../middleware/auth.middleware');
// Productos
router.get('/', verifyToken, marketplaceController.findAll);
router.get('/:id', verifyToken, marketplaceController.findById);
router.post('/nuevo', verifyToken, marketplaceController.create);
router.put('/:id/editar', verifyToken, marketplaceController.update);
router.delete('/:id/eliminar', verifyToken, marketplaceController.remove);

// Carrito y pagos
router.get('/carrito/:userId', verifyToken, marketplaceController.carrito);
router.post('/pago', verifyToken, marketplaceController.pago);
router.get('/historial/:userId', verifyToken, marketplaceController.historial);

module.exports = router;
