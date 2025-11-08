const innovacionService = require('../services/innovacion.service');

// Obtener viajes de bienestar
exports.viajesBienestar = async (req, res) => {
  try {
    const viajes = await innovacionService.viajesBienestar();
    res.status(200).json(viajes);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener viajes de bienestar', error });
  }
};

// Obtener experiencias VR
exports.experienciasVR = async (req, res) => {
  try {
    const experiencias = await innovacionService.experienciasVR();
    res.status(200).json(experiencias);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener experiencias VR', error });
  }
};

// Obtener datos del asistente IA
exports.asistenteIA = async (req, res) => {
  try {
    const { userId } = req.params;
    const asistente = await innovacionService.asistenteIA(userId);
    res.status(200).json(asistente);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener asistente IA', error });
  }
};

// Listar nuevas funciones
exports.nuevasFunciones = async (req, res) => {
  try {
    const funciones = await innovacionService.nuevasFunciones();
    res.status(200).json(funciones);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener nuevas funciones', error });
  }
};

// Enviar idea al laboratorio de innovación
exports.laboratorio = async (req, res) => {
  try {
    const idea = await innovacionService.laboratorio(req.body);
    res.status(201).json({ message: 'Idea enviada correctamente', idea });
  } catch (error) {
    res.status(500).json({ message: 'Error al enviar idea al laboratorio', error });
  }
};
