const marketplaceService = require('../services/marketplace.service');

// Listar productos
exports.findAll = async (req, res) => {
  try {
    const productos = await marketplaceService.findAll();
    res.status(200).json(productos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener productos', error });
  }
};

// Buscar producto por ID
exports.findById = async (req, res) => {
  try {
    const producto = await marketplaceService.findById(req.params.id);
    if (!producto) return res.status(404).json({ message: 'Producto no encontrado' });
    res.status(200).json(producto);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener producto', error });
  }
};

// Crear producto
exports.create = async (req, res) => {
  try {
    const producto = await marketplaceService.create(req.body);
    res.status(201).json({ message: 'Producto creado exitosamente', producto });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear producto', error });
  }
};

// Editar producto
exports.update = async (req, res) => {
  try {
    const actualizado = await marketplaceService.update(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Producto no encontrado' });
    res.status(200).json({ message: 'Producto actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar producto', error });
  }
};

// Eliminar producto
exports.remove = async (req, res) => {
  try {
    const eliminado = await marketplaceService.remove(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Producto no encontrado' });
    res.status(200).json({ message: 'Producto eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar producto', error });
  }
};

// Ver carrito
exports.carrito = async (req, res) => {
  try {
    const carrito = await marketplaceService.carrito(req.params.userId);
    res.status(200).json(carrito);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener carrito', error });
  }
};

// Procesar pago
exports.pago = async (req, res) => {
  try {
    const pago = await marketplaceService.pago(req.body);
    res.status(201).json({ message: 'Pago procesado correctamente', pago });
  } catch (error) {
    res.status(500).json({ message: 'Error al procesar pago', error });
  }
};

// Historial de compras
exports.historial = async (req, res) => {
  try {
    const historial = await marketplaceService.historial(req.params.userId);
    res.status(200).json(historial);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener historial', error });
  }
};
