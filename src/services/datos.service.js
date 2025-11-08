const { db } = require('../config/db.config');

// Listar datos registrados
exports.listarDatos = async () => {
  const [rows] = await db.execute('SELECT * FROM datos ORDER BY fecha DESC');
  return rows;
};

// Subir nuevos datos
exports.subirDatos = async (data) => {
  const { usuario_id, tipo, valor } = data;
  const [result] = await db.execute(
    'INSERT INTO datos (usuario_id, tipo, valor, fecha) VALUES (?, ?, ?, NOW())',
    [usuario_id, tipo, valor]
  );
  return { id: result.insertId, usuario_id, tipo, valor };
};

// Editar datos existentes
exports.editarDato = async (id, data) => {
  const { tipo, valor } = data;
  const [result] = await db.execute(
    'UPDATE datos SET tipo = ?, valor = ? WHERE id = ?',
    [tipo, valor, id]
  );
  return result.affectedRows > 0;
};

// Eliminar datos
exports.deleteDato = async (id) => {
  const [result] = await db.execute('DELETE FROM datos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// Obtener análisis de un dato
exports.getAnalisis = async (id) => {
  const [rows] = await db.execute('SELECT * FROM analisis WHERE dato_id = ?', [id]);
  return rows[0] || null;
};

// Obtener ritmo del usuario
exports.getRitmo = async (id) => {
  const [rows] = await db.execute(
    'SELECT ritmo FROM datos WHERE usuario_id = ? ORDER BY fecha DESC LIMIT 1',
    [id]
  );
  return rows[0] || null;
};

// Comparar datos recientes
exports.compararDatos = async (id) => {
  const [rows] = await db.execute(
    'SELECT tipo, AVG(valor) AS promedio FROM datos WHERE usuario_id = ? GROUP BY tipo',
    [id]
  );
  return rows;
};

// Ver tendencias del usuario
exports.getTendencias = async (id) => {
  const [rows] = await db.execute(
    'SELECT fecha, valor FROM datos WHERE usuario_id = ? ORDER BY fecha ASC',
    [id]
  );
  return rows;
};

// Obtener recomendaciones según datos
exports.getRecomendaciones = async (id) => {
  const [rows] = await db.execute(
    'SELECT * FROM recomendaciones WHERE usuario_id = ? ORDER BY prioridad DESC',
    [id]
  );
  return rows;
};

// Exportar datos
exports.exportarDatos = async (id) => {
  const [rows] = await db.execute('SELECT * FROM datos WHERE usuario_id = ?', [id]);
  return rows;
};
