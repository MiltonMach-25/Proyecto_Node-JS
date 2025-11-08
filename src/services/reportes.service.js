const { db } = require('../config/db.config');

// Crear nuevo reporte
exports.nuevo = async ({ id_usuario, titulo, descripcion, tipo }) => {
  const [result] = await db.execute(
    'INSERT INTO reportes (id_usuario, titulo, descripcion, tipo, fecha_creacion) VALUES (?, ?, ?, ?, NOW())',
    [id_usuario, titulo, descripcion, tipo]
  );
  return { id: result.insertId, id_usuario, titulo, descripcion, tipo };
};

// Editar reporte
exports.editar = async (id, { titulo, descripcion, tipo }) => {
  const [result] = await db.execute(
    'UPDATE reportes SET titulo = ?, descripcion = ?, tipo = ? WHERE id = ?',
    [titulo, descripcion, tipo, id]
  );
  return result.affectedRows > 0;
};

// Eliminar reporte
exports.eliminar = async (id) => {
  const [result] = await db.execute('DELETE FROM reportes WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// Obtener detalles del reporte
exports.detalles = async (id) => {
  const [rows] = await db.execute('SELECT * FROM reportes WHERE id = ?', [id]);
  return rows[0] || null;
};

// Descargar reporte (simulado)
exports.descargar = async (id) => {
  const [rows] = await db.execute('SELECT * FROM reportes WHERE id = ?', [id]);
  return rows[0] || null;
};
