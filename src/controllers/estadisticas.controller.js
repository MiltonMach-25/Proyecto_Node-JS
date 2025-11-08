const estadisticasService = require('../services/estadisticas.service');

// Obtener estadísticas de estrés
exports.getEstres = async (req, res) => {
  try {
    const estres = await estadisticasService.getEstres();
    res.status(200).json(estres);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener estadísticas de estrés', error });
  }
};

// Obtener lista de usuarios
exports.getUsuarios = async (req, res) => {
  try {
    const usuarios = await estadisticasService.getUsuarios();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener usuarios', error });
  }
};

// Obtener estadísticas por usuario
exports.getUsuario = async (req, res) => {
  try {
    const usuario = await estadisticasService.getUsuario(req.params.id);
    if (!usuario.length) return res.status(404).json({ message: 'Usuario sin estadísticas' });
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener estadísticas del usuario', error });
  }
};

// Obtener estadísticas globales
exports.getGlobales = async (req, res) => {
  try {
    const globales = await estadisticasService.getGlobales();
    res.status(200).json(globales);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener estadísticas globales', error });
  }
};

// Crear reporte
exports.crearReporte = async (req, res) => {
  try {
    const reporte = await estadisticasService.crearReporte(req.body);
    res.status(201).json({ message: 'Reporte creado correctamente', reporte });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear reporte', error });
  }
};

// Editar reporte
exports.editarReporte = async (req, res) => {
  try {
    const editado = await estadisticasService.editarReporte(req.params.id, req.body);
    if (!editado) return res.status(404).json({ message: 'Reporte no encontrado' });
    res.status(200).json({ message: 'Reporte editado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al editar reporte', error });
  }
};

// Eliminar reporte
exports.eliminarReporte = async (req, res) => {
  try {
    const eliminado = await estadisticasService.eliminarReporte(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Reporte no encontrado' });
    res.status(200).json({ message: 'Reporte eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar reporte', error });
  }
};

// Obtener detalles del reporte
exports.getReporte = async (req, res) => {
  try {
    const reporte = await estadisticasService.getReporte(req.params.id);
    if (!reporte) return res.status(404).json({ message: 'Reporte no encontrado' });
    res.status(200).json(reporte);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener reporte', error });
  }
};

// Descargar reporte
exports.descargarReporte = async (req, res) => {
  try {
    const reporte = await estadisticasService.descargarReporte(req.params.id);
    if (!reporte) return res.status(404).json({ message: 'Reporte no encontrado' });
    res.status(200).json({ message: 'Descarga completada', reporte });
  } catch (error) {
    res.status(500).json({ message: 'Error al descargar reporte', error });
  }
};
