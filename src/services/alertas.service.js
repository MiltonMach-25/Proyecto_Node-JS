const { db } = require('../config/db.config');

// Crear alerta
exports.crearAlerta = async ({ userId, tipo, descripcion, nivel }) => {
  const [result] = await db.execute(
    'INSERT INTO alertas (usuario_id, tipo, descripcion, nivel, fecha, resuelta) VALUES (?, ?, ?, ?, NOW(), 0)',
    [userId, tipo, descripcion, nivel]
  );
  return { id: result.insertId, userId, tipo, descripcion, nivel };
};

// Resolver alerta
exports.resolverAlerta = async (id) => {
  const [result] = await db.execute(
    'UPDATE alertas SET resuelta = 1 WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};

// Eliminar alerta
exports.eliminarAlerta = async (id) => {
  const [result] = await db.execute(
    'DELETE FROM alertas WHERE id = ?',
    [id]
  );
  return result.affectedRows > 0;
};

// Ver historial por usuario
exports.verHistorial = async (userId) => {
  const [rows] = await db.execute(
    'SELECT * FROM alertas WHERE usuario_id = ? ORDER BY fecha DESC',
    [userId]
  );
  return rows;
};
