const { db } = require('../config/db.config');

// Obtener estadísticas de estrés
exports.getEstres = async () => {
  const [rows] = await db.execute('SELECT usuario_id, nivel_estres, fecha FROM estres ORDER BY fecha DESC');
  return rows;
};

// Obtener lista de usuarios con estadísticas
exports.getUsuarios = async () => {
  const [rows] = await db.execute('SELECT id_usuario, nombre, correo FROM usuarios');
  return rows;
};

// Obtener estadísticas específicas de un usuario
exports.getUsuario = async (id) => {
  const [rows] = await db.execute('SELECT * FROM estres WHERE usuario_id = ? ORDER BY fecha DESC', [id]);
  return rows;
};

// Obtener estadísticas globales
exports.getGlobales = async () => {
  const [rows] = await db.execute(
    'SELECT AVG(nivel_estres) AS promedio_estres, COUNT(DISTINCT usuario_id) AS total_usuarios FROM estres'
  );
  return rows[0];
};

// Crear reporte
exports.crearReporte = async (data) => {
  const { usuario_id, titulo, contenido } = data;
  const [result] = await db.execute(
    'INSERT INTO reportes (usuario_id, titulo, contenido, fecha) VALUES (?, ?, ?, NOW())',
    [usuario_id, titulo, contenido]
  );
  return { id: result.insertId, usuario_id, titulo, contenido };
};

// Editar reporte
exports.editarReporte = async (id, data) => {
  const { titulo, contenido } = data;
  const [result] = await db.execute('UPDATE reportes SET titulo = ?, contenido = ? WHERE id = ?', [
    titulo,
    contenido,
    id
  ]);
  return result.affectedRows > 0;
};

// Eliminar reporte
exports.eliminarReporte = async (id) => {
  const [result] = await db.execute('DELETE FROM reportes WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// Obtener reporte por ID
exports.getReporte = async (id) => {
  const [rows] = await db.execute('SELECT * FROM reportes WHERE id = ?', [id]);
  return rows[0] || null;
};

// Descargar reporte (simulado)
exports.descargarReporte = async (id) => {
  const [rows] = await db.execute('SELECT * FROM reportes WHERE id = ?', [id]);
  return rows[0] || null;
};
