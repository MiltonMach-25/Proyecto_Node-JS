const eventosService = require('../services/eventos.service');

// Listar eventos
exports.listarEventos = async (req, res) => {
  try {
    const eventos = await eventosService.listarEventos();
    res.status(200).json(eventos);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar eventos', error });
  }
};

// Crear nuevo evento
exports.crearEvento = async (req, res) => {
  try {
    const evento = await eventosService.crearEvento(req.body);
    res.status(201).json({ message: 'Evento creado correctamente', evento });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear evento', error });
  }
};

// Editar evento
exports.editarEvento = async (req, res) => {
  try {
    const actualizado = await eventosService.editarEvento(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Evento no encontrado' });
    res.status(200).json({ message: 'Evento actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al editar evento', error });
  }
};

// Eliminar evento
exports.eliminarEvento = async (req, res) => {
  try {
    const eliminado = await eventosService.eliminarEvento(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Evento no encontrado' });
    res.status(200).json({ message: 'Evento eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar evento', error });
  }
};

// Inscribirse a evento
exports.inscribirse = async (req, res) => {
  try {
    const id_usuario = req.user.id_usuario;
    const inscripcion = await eventosService.inscribirse(req.params.id, id_usuario);
    res.status(201).json({ message: 'Inscripción exitosa', inscripcion });
  } catch (error) {
    res.status(500).json({ message: 'Error al inscribirse al evento', error });
  }
};

// Cancelar inscripción
exports.cancelarInscripcion = async (req, res) => {
  try {
    const id_usuario = req.user.id_usuario;
    const cancelado = await eventosService.cancelarInscripcion(req.params.id, id_usuario);
    if (!cancelado) return res.status(404).json({ message: 'No se encontró inscripción activa' });
    res.status(200).json({ message: 'Inscripción cancelada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al cancelar inscripción', error });
  }
};

// Obtener calendario
exports.getCalendario = async (req, res) => {
  try {
    const calendario = await eventosService.getCalendario();
    res.status(200).json(calendario);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener calendario de eventos', error });
  }
};
