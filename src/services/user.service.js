const { db } = require('../config/db.config');

// Lista todos los usuarios
exports.listarUsuarios = async () => {
  const [rows] = await db.execute('SELECT id_usuario, nombre, correo, estado FROM usuarios');
  return rows;
};

// Obtiene perfil de un usuario
exports.perfilUsuario = async (id) => {
  const [rows] = await db.execute('SELECT * FROM usuarios WHERE id_usuario = ?', [id]);
  return rows[0] || null;
};

// Actualiza la información del usuario
exports.actualizarUsuario = async (id, { nombre, correo }) => {
  const [result] = await db.execute(
    'UPDATE usuarios SET nombre = ?, correo = ? WHERE id_usuario = ?',
    [nombre, correo, id]
  );
  return result.affectedRows > 0;
};

// Elimina un usuario
exports.eliminarUsuario = async (id) => {
  const [result] = await db.execute('DELETE FROM usuarios WHERE id_usuario = ?', [id]);
  return result.affectedRows > 0;
};

// Ver preferencias del usuario
exports.verPreferencias = async (id) => {
  const [rows] = await db.execute('SELECT * FROM preferencias WHERE id_usuario = ?', [id]);
  return rows[0] || null;
};

// Configurar notificaciones
exports.configurarNotificaciones = async (id, { notificaciones }) => {
  const [result] = await db.execute(
    'UPDATE usuarios SET notificaciones = ? WHERE id_usuario = ?',
    [notificaciones, id]
  );
  return result.affectedRows > 0;
};

// Ver conexiones (ejemplo de actividad)
exports.verConexiones = async (id) => {
  const [rows] = await db.execute('SELECT * FROM conexiones WHERE id_usuario = ?', [id]);
  return rows;
};

// Cambiar estado del usuario (activo/inactivo)
exports.cambiarEstado = async (id, { estado }) => {
  const [result] = await db.execute(
    'UPDATE usuarios SET estado = ? WHERE id_usuario = ?',
    [estado, id]
  );
  return result.affectedRows > 0;
};
