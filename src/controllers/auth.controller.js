const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { db, jwtConfig } = require('../config/db.config');
const authService = require('../services/auth.service');
require('dotenv').config();

// Registrar usuario
exports.registrar = async (req, res) => {
  try {
    const { nombre, correo, contraseña } = req.body;
    const hash = await bcrypt.hash(contraseña, 10);
    const usuario = await authService.registrar({ nombre, correo, contraseña: hash });
    res.status(201).json({ message: 'Usuario registrado correctamente', usuario });
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar usuario', error });
  }
};

// Iniciar sesión
exports.login = async (req, res) => {
  try {
    const { correo, contraseña } = req.body;
    const usuario = await authService.login({ correo });
    if (!usuario) return res.status(401).json({ message: 'Correo no registrado' });

    const valido = await bcrypt.compare(contraseña, usuario.contraseña);
    if (!valido) return res.status(401).json({ message: 'Contraseña incorrecta' });

    const token = jwt.sign({ id_usuario: usuario.id_usuario, correo: usuario.correo }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
    await db.execute('UPDATE usuarios SET token = ? WHERE id_usuario = ?', [token, usuario.id_usuario]);
    res.status(200).json({ message: 'Inicio de sesión exitoso', token, usuario });
  } catch (error) {
    res.status(500).json({ message: 'Error al iniciar sesión', error });
  }
};

// Recuperar cuenta
exports.recuperar = async (req, res) => {
  try {
    const usuario = await authService.recuperar(req.body.correo);
    if (!usuario) return res.status(404).json({ message: 'Correo no registrado' });
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: 'Error al recuperar cuenta', error });
  }
};

// Cerrar sesión
exports.logout = async (req, res) => {
  try {
    const cerrado = await authService.logout(req.params.id);
    if (!cerrado) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json({ message: 'Sesión cerrada correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al cerrar sesión', error });
  }
};

// Verificar cuenta
exports.verificar = async (req, res) => {
  try {
    const usuario = await authService.verificar(req.params.id);
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: 'Error al verificar cuenta', error });
  }
};

// Obtener token guardado
exports.token = async (req, res) => {
  try {
    const token = await authService.token(req.params.id);
    if (!token) return res.status(404).json({ message: 'Token no encontrado' });
    res.status(200).json(token);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener token', error });
  }
};

// Listar dispositivos
exports.dispositivos = async (req, res) => {
  try {
    const dispositivos = await authService.dispositivos(req.params.id);
    res.status(200).json(dispositivos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener dispositivos', error });
  }
};

// Desvincular dispositivo
exports.desvincular = async (req, res) => {
  try {
    const eliminado = await authService.desvincular(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Dispositivo no encontrado' });
    res.status(200).json({ message: 'Dispositivo desvinculado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al desvincular dispositivo', error });
  }
};
