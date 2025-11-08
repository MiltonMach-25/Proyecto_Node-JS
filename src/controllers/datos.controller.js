const datosService = require('../services/datos.service');

// Listar datos
exports.listarDatos = async (req, res) => {
  try {
    const datos = await datosService.listarDatos();
    res.status(200).json(datos);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar datos', error });
  }
};

// Subir nuevos datos
exports.subirDatos = async (req, res) => {
  try {
    const dato = await datosService.subirDatos(req.body);
    res.status(201).json({ message: 'Dato subido correctamente', dato });
  } catch (error) {
    res.status(500).json({ message: 'Error al subir datos', error });
  }
};

// Editar dato
exports.editarDato = async (req, res) => {
  try {
    const actualizado = await datosService.editarDato(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Dato no encontrado' });
    res.status(200).json({ message: 'Dato actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al editar dato', error });
  }
};

// Eliminar dato
exports.deleteDato = async (req, res) => {
  try {
    const eliminado = await datosService.deleteDato(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Dato no encontrado' });
    res.status(200).json({ message: 'Dato eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar dato', error });
  }
};

// Obtener análisis
exports.getAnalisis = async (req, res) => {
  try {
    const analisis = await datosService.getAnalisis(req.params.id);
    if (!analisis) return res.status(404).json({ message: 'Análisis no encontrado' });
    res.status(200).json(analisis);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener análisis', error });
  }
};

// Obtener ritmo
exports.getRitmo = async (req, res) => {
  try {
    const ritmo = await datosService.getRitmo(req.params.id);
    if (!ritmo) return res.status(404).json({ message: 'Ritmo no encontrado' });
    res.status(200).json(ritmo);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener ritmo', error });
  }
};

// Comparar datos
exports.compararDatos = async (req, res) => {
  try {
    const comparacion = await datosService.compararDatos(req.params.id);
    res.status(200).json(comparacion);
  } catch (error) {
    res.status(500).json({ message: 'Error al comparar datos', error });
  }
};

// Tendencias
exports.getTendencias = async (req, res) => {
  try {
    const tendencias = await datosService.getTendencias(req.params.id);
    res.status(200).json(tendencias);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener tendencias', error });
  }
};

// Recomendaciones
exports.getRecomendaciones = async (req, res) => {
  try {
    const recomendaciones = await datosService.getRecomendaciones(req.params.id);
    res.status(200).json(recomendaciones);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener recomendaciones', error });
  }
};

// Exportar datos
exports.exportarDatos = async (req, res) => {
  try {
    const datos = await datosService.exportarDatos(req.params.id);
    res.status(200).json({ message: 'Datos exportados correctamente', datos });
  } catch (error) {
    res.status(500).json({ message: 'Error al exportar datos', error });
  }
};
