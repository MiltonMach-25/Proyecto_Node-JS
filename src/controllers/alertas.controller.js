const alertasService = require('../services/alertas.service');

// Crear alerta
exports.crearAlerta = async (req, res) => {
  try {
    const alerta = await alertasService.crearAlerta(req.body);
    res.status(201).json({ message: 'Alerta creada correctamente', alerta });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear alerta', error: error.message });
  }
};

// Resolver alerta
exports.resolverAlerta = async (req, res) => {
  try {
    const id = req.params.id;
    const resuelta = await alertasService.resolverAlerta(id);
    if (!resuelta) {
      return res.status(404).json({ message: 'Alerta no encontrada' });
    }
    res.status(200).json({ message: 'Alerta resuelta correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al resolver alerta', error: error.message });
  }
};

// Eliminar alerta
exports.eliminarAlerta = async (req, res) => {
  try {
    const id = req.params.id;
    const eliminada = await alertasService.eliminarAlerta(id);
    if (!eliminada) {
      return res.status(404).json({ message: 'Alerta no encontrada' });
    }
    res.status(200).json({ message: 'Alerta eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar alerta', error: error.message });
  }
};

// Ver historial de alertas
exports.verHistorial = async (req, res) => {
  try {
    const userId = req.params.userId;
    const historial = await alertasService.verHistorial(userId);
    res.status(200).json(historial);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener historial', error: error.message });
  }
};
