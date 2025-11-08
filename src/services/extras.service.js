const { db } = require('../config/db.config');

// Obtener configuración avanzada
exports.getConfiguracion = async () => {
  const [rows] = await db.execute('SELECT * FROM configuraciones LIMIT 1');
  return rows[0] || {};
};

// Obtener centro de ayuda
exports.getAyuda = async () => {
  const [rows] = await db.execute('SELECT * FROM centro_ayuda ORDER BY id DESC');
  return rows;
};

// Enviar consulta o mensaje al soporte
exports.consultaData = async ({ nombre, correo, mensaje }) => {
  const [result] = await db.execute(
    'INSERT INTO soporte_consultas (nombre, correo, mensaje, fecha_envio) VALUES (?, ?, ?, NOW())',
    [nombre, correo, mensaje]
  );
  return { id_consulta: result.insertId, nombre, correo, mensaje };
};

// Ver políticas de privacidad
exports.getPoliticas = async () => {
  const [rows] = await db.execute('SELECT * FROM politicas_privacidad ORDER BY id DESC');
  return rows;
};

// Ver términos y condiciones
exports.getTerminos = async () => {
  const [rows] = await db.execute('SELECT * FROM terminos_condiciones ORDER BY id DESC');
  return rows;
};

// Ver actualizaciones recientes
exports.getActualizaciones = async () => {
  const [rows] = await db.execute('SELECT * FROM actualizaciones ORDER BY fecha DESC');
  return rows;
};
