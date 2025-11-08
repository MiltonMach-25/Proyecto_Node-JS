const { db } = require('../config/db.config');

// Ver publicaciones de la comunidad
exports.verComunidad = async () => {
  const [rows] = await db.execute(`
    SELECT p.id, p.titulo, p.contenido, p.fecha, u.nombre AS autor
    FROM publicaciones p
    JOIN usuarios u ON p.usuario_id = u.id_usuario
    ORDER BY p.fecha DESC
  `);
  return rows;
};

// Crear nueva publicación
exports.crearPublicacion = async ({ usuario_id, titulo, contenido }) => {
  const [result] = await db.execute(
    'INSERT INTO publicaciones (usuario_id, titulo, contenido, fecha) VALUES (?, ?, ?, NOW())',
    [usuario_id, titulo, contenido]
  );
  return { id: result.insertId, usuario_id, titulo, contenido };
};

// Ver comentarios de una publicación
exports.verComentarios = async (idPublicacion) => {
  const [rows] = await db.execute(
    `SELECT c.id, c.comentario, c.fecha, u.nombre AS autor
     FROM comentarios c
     JOIN usuarios u ON c.usuario_id = u.id_usuario
     WHERE c.publicacion_id = ?
     ORDER BY c.fecha ASC`,
    [idPublicacion]
  );
  return rows;
};

// Ver grupos disponibles
exports.verGrupos = async () => {
  const [rows] = await db.execute('SELECT * FROM grupos ORDER BY nombre ASC');
  return rows;
};

// Unirse a un grupo
exports.unirse = async (grupoId, usuarioId) => {
  const [result] = await db.execute(
    'INSERT INTO grupo_miembros (grupo_id, usuario_id) VALUES (?, ?)',
    [grupoId, usuarioId]
  );
  return { grupoId, usuarioId, unido: result.affectedRows > 0 };
};

// Salir de un grupo
exports.salir = async (grupoId, usuarioId) => {
  const [result] = await db.execute(
    'DELETE FROM grupo_miembros WHERE grupo_id = ? AND usuario_id = ?',
    [grupoId, usuarioId]
  );
  return { grupoId, usuarioId, salido: result.affectedRows > 0 };
};

// Reaccionar a publicación (like/dislike)
exports.reaccionar = async (idPublicacion, { tipo, usuario_id }) => {
  const [result] = await db.execute(
    'INSERT INTO reacciones (publicacion_id, usuario_id, tipo) VALUES (?, ?, ?)',
    [idPublicacion, usuario_id, tipo]
  );
  return { idPublicacion, tipo, usuario_id, registrada: result.affectedRows > 0 };
};

// Ver mensajes de usuario
exports.verMensajes = async (usuarioId) => {
  const [rows] = await db.execute(
    `SELECT m.id, m.contenido, m.fecha, u.nombre AS remitente
     FROM mensajes m
     JOIN usuarios u ON m.remitente_id = u.id_usuario
     WHERE m.destinatario_id = ?
     ORDER BY m.fecha DESC`,
    [usuarioId]
  );
  return rows;
};
