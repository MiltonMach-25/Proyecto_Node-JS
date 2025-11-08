const { db } = require('../config/db.config');

// Obtener estado del conductor
exports.getEstado = async (id) => {
  const [rows] = await db.execute('SELECT * FROM conductores WHERE id_conductor = ?', [id]);
  return rows[0] || null;
};

// Obtener historial del conductor
exports.getHistorial = async (id) => {
  const [rows] = await db.execute('SELECT * FROM historial_conductor WHERE id_conductor = ? ORDER BY fecha DESC', [id]);
  return rows;
};

// Actualizar configuración del conductor
exports.actualizarConfiguracion = async (id, configuracion) => {
  const [result] = await db.execute(
    'UPDATE conductores SET configuracion = ? WHERE id_conductor = ?',
    [configuracion, id]
  );
  return result.affectedRows > 0;
};

// Activar modo de conducción
exports.activarModo = async (id, modo) => {
  const [result] = await db.execute(
    'UPDATE conductores SET modo_activo = ? WHERE id_conductor = ?',
    [modo, id]
  );
  return result.affectedRows > 0;
};

// Obtener tiempo de descanso
exports.getDescanso = async (id) => {
  const [rows] = await db.execute(
    'SELECT * FROM descansos WHERE id_conductor = ? ORDER BY inicio DESC LIMIT 1',
    [id]
  );
  return rows[0] || null;
};

// Obtener ruta segura
exports.getRutaSegura = async () => {
  const [rows] = await db.execute('SELECT * FROM rutas_seguras ORDER BY prioridad DESC');
  return rows;
};