const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { db, jwtConfig } = require('../config/db.config');
require('dotenv').config();

/**
 * Registro de usuario
 */
exports.registrar = async (req, res) => {
  try {
    const { nombre, correo, password } = req.body;

    if (!nombre || !correo || !password) {
      return res.status(400).json({ message: 'Todos los campos son obligatorios' });
    }

    // Verificar si el correo ya existe
    const [existe] = await db.execute('SELECT * FROM Usuarios WHERE correo = ?', [correo]);
    if (existe.length > 0) {
      return res.status(400).json({ message: 'El correo ya está registrado' });
    }

    // Encriptar contraseña
    const hash = await bcrypt.hash(password, 10);

    // Insertar nuevo usuario
    const [resultado] = await db.execute(
      'INSERT INTO Usuarios (nombre, correo, password) VALUES (?, ?, ?)',
      [nombre, correo, hash]
    );

    res.status(201).json({
      message: '✅ Usuario registrado correctamente',
      usuario: { id_usuario: resultado.insertId, nombre, correo },
    });
  } catch (error) {
    console.error('Error al registrar usuario:', error);
    res.status(500).json({ message: 'Error al registrar usuario' });
  }
};

/**
 * Inicio de sesión
 */
exports.login = async (req, res) => {
  try {
    const { correo, password } = req.body;

    if (!correo || !password) {
      return res.status(400).json({ message: 'Correo y contraseña son obligatorios' });
    }

    const [usuarios] = await db.execute('SELECT * FROM Usuarios WHERE correo = ?', [correo]);
    const usuario = usuarios[0];

    if (!usuario) {
      return res.status(401).json({ message: 'Correo no registrado' });
    }

    // Verificar contraseña
    const valido = await bcrypt.compare(password, usuario.password);
    if (!valido) {
      return res.status(401).json({ message: 'Contraseña incorrecta' });
    }

    // Crear token
    const token = jwt.sign(
      { id_usuario: usuario.id_usuario, correo: usuario.correo },
      jwtConfig.secret,
      { expiresIn: jwtConfig.expiresIn || '1d' }
    );

    // Guardar token en la tabla TokensAcceso
    await db.execute(
      'INSERT INTO TokensAcceso (id_usuario, token, expira) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 1 DAY))',
      [usuario.id_usuario, token]
    );

    res.status(200).json({
      message: 'Inicio de sesión exitoso',
      token,
      usuario: {
        id_usuario: usuario.id_usuario,
        nombre: usuario.nombre,
        correo: usuario.correo,
      },
    });
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    res.status(500).json({ message: 'Error al iniciar sesión' });
  }
};

/**
 * Recuperar cuenta por correo
 */
exports.recuperar = async (req, res) => {
  try {
    const { correo } = req.body;

    if (!correo) return res.status(400).json({ message: 'El correo es obligatorio' });

    const [usuario] = await db.execute('SELECT * FROM Usuarios WHERE correo = ?', [correo]);
    if (usuario.length === 0) return res.status(404).json({ message: 'Correo no registrado' });

    res.status(200).json({ message: 'Usuario encontrado', usuario: usuario[0] });
  } catch (error) {
    console.error('Error al recuperar cuenta:', error);
    res.status(500).json({ message: 'Error al recuperar cuenta' });
  }
};

/**
 * Cerrar sesión
 */
exports.logout = async (req, res) => {
  try {
    const { id } = req.params;
    await db.execute('DELETE FROM TokensAcceso WHERE id_usuario = ?', [id]);
    res.status(200).json({ message: 'Sesión cerrada correctamente' });
  } catch (error) {
    console.error('Error al cerrar sesión:', error);
    res.status(500).json({ message: 'Error al cerrar sesión' });
  }
};

/**
 * Verificar usuario
 */
exports.verificar = async (req, res) => {
  try {
    const { id } = req.params;
    const [usuario] = await db.execute(
      'SELECT id_usuario, nombre, correo FROM Usuarios WHERE id_usuario = ?',
      [id]
    );
    if (usuario.length === 0) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json(usuario[0]);
  } catch (error) {
    console.error('Error al verificar usuario:', error);
    res.status(500).json({ message: 'Error al verificar usuario' });
  }
};

/**
 * Obtener token guardado
 */
exports.token = async (req, res) => {
  try {
    const { id } = req.params;
    const [token] = await db.execute('SELECT token FROM TokensAcceso WHERE id_usuario = ?', [id]);
    if (token.length === 0) return res.status(404).json({ message: 'Token no encontrado' });
    res.status(200).json(token[0]);
  } catch (error) {
    console.error('Error al obtener token:', error);
    res.status(500).json({ message: 'Error al obtener token' });
  }
};

/**
 * Listar dispositivos
 */
exports.dispositivos = async (req, res) => {
  try {
    const { id } = req.params;
    const [dispositivos] = await db.execute('SELECT * FROM Dispositivos WHERE id_usuario = ?', [id]);
    res.status(200).json(dispositivos);
  } catch (error) {
    console.error('Error al obtener dispositivos:', error);
    res.status(500).json({ message: 'Error al obtener dispositivos' });
  }
};

/**
 * Desvincular dispositivo
 */
exports.desvincular = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.execute('DELETE FROM Dispositivos WHERE id_dispositivo = ?', [id]);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: 'Dispositivo no encontrado' });
    res.status(200).json({ message: 'Dispositivo desvinculado correctamente' });
  } catch (error) {
    console.error('Error al desvincular dispositivo:', error);
    res.status(500).json({ message: 'Error al desvincular dispositivo' });
  }
};
