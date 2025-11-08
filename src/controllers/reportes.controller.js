const reportesService = require('../services/reportes.service');

// Crear un nuevo reporte
exports.nuevo = async (req, res) => {
  try {
    const reporte = await reportesService.nuevo(req.body);
    res.status(201).json({ message: 'Reporte creado correctamente', reporte });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear el reporte', error });
  }
};

// Editar un reporte existente
exports.editar = async (req, res) => {
  try {
    const actualizado = await reportesService.editar(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Reporte no encontrado' });
    res.status(200).json({ message: 'Reporte actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al editar el reporte', error });
  }
};

// Eliminar un reporte
exports.eliminar = async (req, res) => {
  try {
    const eliminado = await reportesService.eliminar(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Reporte no encontrado' });
    res.status(200).json({ message: 'Reporte eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar el reporte', error });
  }
};

// Ver detalles de un reporte
exports.detalles = async (req, res) => {
  try {
    const reporte = await reportesService.detalles(req.params.id);
    if (!reporte) return res.status(404).json({ message: 'Reporte no encontrado' });
    res.status(200).json(reporte);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener detalles del reporte', error });
  }
};

// Descargar reporte
exports.descargar = async (req, res) => {
  try {
    const reporte = await reportesService.descargar(req.params.id);
    if (!reporte) return res.status(404).json({ message: 'Reporte no encontrado' });
    res.status(200).json({
      message: 'Reporte descargado correctamente',
      reporte
    });
  } catch (error) {
    res.status(500).json({ message: 'Error al descargar el reporte', error });
  }
};