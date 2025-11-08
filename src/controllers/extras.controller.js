const extrasService = require('../services/extras.service');

// Configuración avanzada
exports.getConfiguracion = async (req, res) => {
  try {
    const data = await extrasService.getConfiguracion();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener configuración', error });
  }
};

// Centro de ayuda
exports.getAyuda = async (req, res) => {
  try {
    const data = await extrasService.getAyuda();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener centro de ayuda', error });
  }
};

// Enviar consulta
exports.consultaData = async (req, res) => {
  try {
    const consulta = await extrasService.consultaData(req.body);
    res.status(201).json({ message: 'Consulta enviada correctamente', consulta });
  } catch (error) {
    res.status(500).json({ message: 'Error al enviar consulta', error });
  }
};

// Políticas de privacidad
exports.getPoliticas = async (req, res) => {
  try {
    const politicas = await extrasService.getPoliticas();
    res.status(200).json(politicas);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener políticas de privacidad', error });
  }
};

// Términos y condiciones
exports.getTerminos = async (req, res) => {
  try {
    const terminos = await extrasService.getTerminos();
    res.status(200).json(terminos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener términos y condiciones', error });
  }
};

// Actualizaciones
exports.getActualizaciones = async (req, res) => {
  try {
    const actualizaciones = await extrasService.getActualizaciones();
    res.status(200).json(actualizaciones);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener actualizaciones', error });
  }
};