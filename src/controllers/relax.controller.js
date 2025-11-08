const relaxService = require('../services/relax.service');

// Obtener ejercicios
exports.verEjercicios = async (req, res) => {
  try {
    const ejercicios = await relaxService.verEjercicios();
    res.status(200).json(ejercicios);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener ejercicios', error });
  }
};

// Crear ejercicio
exports.nuevoEjercicio = async (req, res) => {
  try {
    const ejercicio = await relaxService.nuevoEjercicio(req.body);
    res.status(201).json({ message: 'Ejercicio creado correctamente', ejercicio });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear ejercicio', error });
  }
};

// Editar ejercicio
exports.editarEjercicio = async (req, res) => {
  try {
    const actualizado = await relaxService.editarEjercicio(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Ejercicio no encontrado' });
    res.status(200).json({ message: 'Ejercicio actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al editar ejercicio', error });
  }
};

// Eliminar ejercicio
exports.eliminarEjercicio = async (req, res) => {
  try {
    const eliminado = await relaxService.eliminarEjercicio(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Ejercicio no encontrado' });
    res.status(200).json({ message: 'Ejercicio eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar ejercicio', error });
  }
};

// Ver música
exports.verMusica = async (req, res) => {
  try {
    const musica = await relaxService.verMusica();
    res.status(200).json(musica);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener música', error });
  }
};

// Ver meditaciones
exports.verMeditaciones = async (req, res) => {
  try {
    const meditaciones = await relaxService.verMeditaciones();
    res.status(200).json(meditaciones);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener meditaciones', error });
  }
};

// Ver respiración
exports.verRespiracion = async (req, res) => {
  try {
    const ejercicios = await relaxService.verRespiracion();
    res.status(200).json(ejercicios);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener respiraciones', error });
  }
};

// Ver reto de 30 días
exports.verReto30Dias = async (req, res) => {
  try {
    const reto = await relaxService.verReto30Dias();
    res.status(200).json(reto);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener reto', error });
  }
};

// Ver sesiones
exports.verSesiones = async (req, res) => {
  try {
    const sesiones = await relaxService.verSesiones(req.params.id);
    res.status(200).json(sesiones);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener sesiones', error });
  }
};

// Crear sesión
exports.crearSesion = async (req, res) => {
  try {
    const sesion = await relaxService.crearSesion(req.body);
    res.status(201).json({ message: 'Sesión creada correctamente', sesion });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear sesión', error });
  }
};