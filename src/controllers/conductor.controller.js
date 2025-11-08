const conductorService = require('../services/conductor.service');

// Obtener estado del conductor
exports.getEstado = async (req, res) => {
  try {
    const estado = await conductorService.getEstado(req.params.id);
    if (!estado) return res.status(404).json({ message: 'Conductor no encontrado' });
    res.status(200).json(estado);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener estado del conductor', error });
  }
};

// Obtener historial del conductor
exports.getHistorial = async (req, res) => {
  try {
    const historial = await conductorService.getHistorial(req.params.id);
    res.status(200).json(historial);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener historial del conductor', error });
  }
};

// Actualizar configuración del conductor
exports.actualizarConfiguracion = async (req, res) => {
  try {
    const actualizado = await conductorService.actualizarConfiguracion(req.params.id, req.body.configuracion);
    if (!actualizado) return res.status(404).json({ message: 'No se pudo actualizar la configuración' });
    res.status(200).json({ message: 'Configuración actualizada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar configuración', error });
  }
};

// Activar modo de conducción
exports.activarModo = async (req, res) => {
  try {
    const activado = await conductorService.activarModo(req.params.id, req.body.modo);
    if (!activado) return res.status(404).json({ message: 'No se pudo activar el modo' });
    res.status(200).json({ message: 'Modo activado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al activar modo', error });
  }
};

// Obtener tiempo de descanso
exports.getDescanso = async (req, res) => {
  try {
    const descanso = await conductorService.getDescanso(req.params.id);
    if (!descanso) return res.status(404).json({ message: 'No hay descanso registrado' });
    res.status(200).json(descanso);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener descanso', error });
  }
};

// Obtener rutas seguras
exports.getRutaSegura = async (req, res) => {
  try {
    const rutas = await conductorService.getRutaSegura();
    res.status(200).json(rutas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener rutas seguras', error });
  }
};