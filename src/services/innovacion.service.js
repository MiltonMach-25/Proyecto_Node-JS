const { db } = require('../config/db.config');

// Viajes de bienestar
exports.viajesBienestar = async () => {
  const [rows] = await db.execute('SELECT * FROM viajes_bienestar ORDER BY fecha DESC');
  return rows;
};

// Experiencias VR
exports.experienciasVR = async () => {
  const [rows] = await db.execute('SELECT * FROM experiencias_vr ORDER BY id DESC');
  return rows;
};

// Asistente IA (personalizado por usuario)
exports.asistenteIA = async (userId) => {
  const [rows] = await db.execute(
    'SELECT * FROM asistente_ia WHERE id_usuario = ? ORDER BY fecha DESC',
    [userId]
  );
  return rows;
};

// Nuevas funciones del sistema
exports.nuevasFunciones = async () => {
  const [rows] = await db.execute('SELECT * FROM nuevas_funciones ORDER BY fecha_publicacion DESC');
  return rows;
};

// Registro en laboratorio de innovación
exports.laboratorio = async ({ id_usuario, idea, descripcion }) => {
  const [result] = await db.execute(
    'INSERT INTO laboratorio_ideas (id_usuario, idea, descripcion, fecha_envio) VALUES (?, ?, ?, NOW())',
    [id_usuario, idea, descripcion]
  );
  return { id_idea: result.insertId, id_usuario, idea, descripcion };
};