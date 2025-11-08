const { db } = require('../config/db.config');

// Listar eventos
exports.listarEventos = async () => {
  const [rows] = await db.execute('SELECT * FROM eventos ORDER BY fecha DESC');
  return rows;
};

// Crear nuevo evento
exports.crearEvento = async (data) => {
  const { titulo, descripcion, fecha, ubicacion } = data;
  const [result] = await db.execute(
    'INSERT INTO eventos (titulo, descripcion, fecha, ubicacion) VALUES (?, ?, ?, ?)',
    [titulo, descripcion, fecha, ubicacion]
  );
  return { id_evento: result.insertId, titulo, descripcion, fecha, ubicacion };
};

// Editar evento
exports.editarEvento = async (id, data) => {
  const { titulo, descripcion, fecha, ubicacion } = data;
  const [result] = await db.execute(
    'UPDATE eventos SET titulo = ?, descripcion = ?, fecha = ?, ubicacion = ? WHERE id_evento = ?',
    [titulo, descripcion, fecha, ubicacion, id]
  );
  return result.affectedRows > 0;
};

// Eliminar evento
exports.eliminarEvento = async (id) => {
  const [result] = await db.execute('DELETE FROM eventos WHERE id_evento = ?', [id]);
  return result.affectedRows > 0;
};

// Inscribirse a evento
exports.inscribirse = async (id_evento, id_usuario) => {
  const [result] = await db.execute(
    'INSERT INTO inscripciones_eventos (id_evento, id_usuario, fecha_inscripcion) VALUES (?, ?, NOW())',
    [id_evento, id_usuario]
  );
  return { id: result.insertId, id_evento, id_usuario };
};

// Cancelar inscripción
exports.cancelarInscripcion = async (id_evento, id_usuario) => {
  const [result] = await db.execute(
    'DELETE FROM inscripciones_eventos WHERE id_evento = ? AND id_usuario = ?',
    [id_evento, id_usuario]
  );
  return result.affectedRows > 0;
};

// Obtener calendario de eventos
exports.getCalendario = async () => {
  const [rows] = await db.execute(
    'SELECT id_evento, titulo, fecha, ubicacion FROM eventos ORDER BY fecha ASC'
  );
  return rows;
};
