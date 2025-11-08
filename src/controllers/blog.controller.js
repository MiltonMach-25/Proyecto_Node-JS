const blogService = require('../services/blog.service');

// Ver artículos 
exports.verArticulos = async (req, res) => {
  try {
    const data = await blogService.verArticulos();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener artículos', error });
  }
};

// Crear artículo 
exports.crearArticulo = async (req, res) => {
  try {
    const articulo = await blogService.crearArticulo(req.body);
    res.status(201).json({ message: 'Artículo creado correctamente', articulo });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear artículo', error });
  }
};

// Editar artículo 
exports.editarArticulo = async (req, res) => {
  try {
    const actualizado = await blogService.editarArticulo(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Artículo no encontrado' });
    res.status(200).json({ message: 'Artículo actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al editar artículo', error });
  }
};

// Eliminar artículo 
exports.eliminarArticulo = async (req, res) => {
  try {
    const eliminado = await blogService.eliminarArticulo(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Artículo no encontrado' });
    res.status(200).json({ message: 'Artículo eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar artículo', error });
  }
};

// Ver categorías 
exports.verCategorias = async (req, res) => {
  try {
    const categorias = await blogService.verCategorias();
    res.status(200).json(categorias);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener categorías', error });
  }
};

// Ver comentarios 
exports.verComentarios = async (req, res) => {
  try {
    const comentarios = await blogService.verComentarios();
    res.status(200).json(comentarios);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener comentarios', error });
  }
};
