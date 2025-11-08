const { db } = require('../config/db.config');

// Ver ejercicios de relajación
exports.verEjercicios = async () => {
  const [rows] = await db.execute('SELECT * FROM ejercicios_relax ORDER BY id DESC');
  return rows;
};

// Crear nuevo ejercicio
exports.nuevoEjercicio = async ({ titulo, descripcion, duracion, nivel }) => {
  const [result] = await db.execute(
    'INSERT INTO ejercicios_relax (titulo, descripcion, duracion, nivel, fecha_creacion) VALUES (?, ?, ?, ?, NOW())',
    [titulo, descripcion, duracion, nivel]
  );
  return { id: result.insertId, titulo, descripcion, duracion, nivel };
};

// Editar ejercicio existente
exports.editarEjercicio = async (id, { titulo, descripcion, duracion, nivel }) => {
  const [result] = await db.execute(
    'UPDATE ejercicios_relax SET titulo = ?, descripcion = ?, duracion = ?, nivel = ? WHERE id = ?',
    [titulo, descripcion, duracion, nivel, id]
  );
  return result.affectedRows > 0;
};

// Eliminar ejercicio
exports.eliminarEjercicio = async (id) => {
  const [result] = await db.execute('DELETE FROM ejercicios_relax WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// Ver música relajante
exports.verMusica = async () => {
  const [rows] = await db.execute('SELECT * FROM musica_relax ORDER BY id DESC');
  return rows;
};

// Ver meditaciones guiadas
exports.verMeditaciones = async () => {
  const [rows] = await db.execute('SELECT * FROM meditaciones ORDER BY id DESC');
  return rows;
};

// Ver técnicas de respiración
exports.verRespiracion = async () => {
  const [rows] = await db.execute('SELECT * FROM respiracion ORDER BY id DESC');
  return rows;
};

// Ver reto de 30 días
exports.verReto30Dias = async () => {
  const [rows] = await db.execute('SELECT * FROM reto_30dias ORDER BY dia ASC');
  return rows;
};

// Ver sesiones de un usuario
exports.verSesiones = async (idUsuario) => {
  const [rows] = await db.execute(
    'SELECT * FROM sesiones_relax WHERE id_usuario = ? ORDER BY fecha DESC',
    [idUsuario]
  );
  return rows;
};

// Crear nueva sesión
exports.crearSesion = async ({ id_usuario, tipo, duracion }) => {
  const [result] = await db.execute(
    'INSERT INTO sesiones_relax (id_usuario, tipo, duracion, fecha) VALUES (?, ?, ?, NOW())',
    [id_usuario, tipo, duracion]
  );
  return { id: result.insertId, id_usuario, tipo, duracion };
};
