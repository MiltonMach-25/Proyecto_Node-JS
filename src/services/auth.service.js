const { db } = require('../config/db.config');

// Registrar usuario
// src/services/auth.service.js
exports.registrar = async ({ nombre, correo, password }) => {
  const [result] = await db.execute(
    'INSERT INTO Usuarios (nombre, correo, password) VALUES (?, ?, ?)',
    [nombre, correo, password]
  );
  return { id_usuario: result.insertId, nombre, correo };
};

exports.login = async ({ correo }) => {
  const [rows] = await db.execute(
    'SELECT id_usuario, nombre, correo, password FROM Usuarios WHERE correo = ?',
    [correo]
  );
  return rows[0] || null;
};


// Cerrar sesión
exports.logout = async (id_usuario) => {
  const [result] = await db.execute('UPDATE usuarios SET session_activa = 0 WHERE id_usuario = ?', [id_usuario]);
  return result.affectedRows > 0;
};

// Recuperar usuario
exports.recuperar = async (correo) => {
  const [rows] = await db.execute('SELECT id_usuario, nombre, correo FROM usuarios WHERE correo = ?', [correo]);
  return rows[0] || null;
};

// Verificar usuario
exports.verificar = async (id_usuario) => {
  const [rows] = await db.execute('SELECT verificado FROM usuarios WHERE id_usuario = ?', [id_usuario]);
  return rows[0] || null;
};

// Obtener token guardado
exports.token = async (id_usuario) => {
  const [rows] = await db.execute('SELECT token FROM usuarios WHERE id_usuario = ?', [id_usuario]);
  return rows[0] || null;
};

// Listar dispositivos
exports.dispositivos = async (id_usuario) => {
  const [rows] = await db.execute('SELECT * FROM dispositivos WHERE id_usuario = ?', [id_usuario]);
  return rows;
};

// Desvincular dispositivo
exports.desvincular = async (id_dispositivo) => {
  const [result] = await db.execute('DELETE FROM dispositivos WHERE id_dispositivo = ?', [id_dispositivo]);
  return result.affectedRows > 0;
};
