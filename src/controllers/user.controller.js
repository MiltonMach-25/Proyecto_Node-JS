const userService = require('../services/user.service');

// Lista todos los usuarios
exports.listarUsuarios = async (req, res) => {
  try {
    const usuarios = await userService.listarUsuarios();
    res.status(200).json(usuarios);
  } catch (error) {
    res.status(500).json({ message: 'Error al listar usuarios', error });
  }
};

// Obtiene perfil del usuario
exports.perfilUsuario = async (req, res) => {
  try {
    const usuario = await userService.perfilUsuario(req.params.id);
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json(usuario);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener perfil', error });
  }
};

// Actualiza la información de un usuario
exports.actualizarUsuario = async (req, res) => {
  try {
    const actualizado = await userService.actualizarUsuario(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json({ message: 'Usuario actualizado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al actualizar usuario', error });
  }
};

// Elimina usuario
exports.eliminarUsuario = async (req, res) => {
  try {
    const eliminado = await userService.eliminarUsuario(req.params.id);
    if (!eliminado) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json({ message: 'Usuario eliminado correctamente' });
  } catch (error) {
    res.status(500).json({ message: 'Error al eliminar usuario', error });
  }
};

// Ver preferencias del usuario
exports.verPreferencias = async (req, res) => {
  try {
    const preferencias = await userService.verPreferencias(req.params.id);
    if (!preferencias) return res.status(404).json({ message: 'Preferencias no encontradas' });
    res.status(200).json(preferencias);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener preferencias', error });
  }
};

// Configurar notificaciones
exports.configurarNotificaciones = async (req, res) => {
  try {
    const actualizado = await userService.configurarNotificaciones(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json({ message: 'Configuración de notificaciones actualizada' });
  } catch (error) {
    res.status(500).json({ message: 'Error al configurar notificaciones', error });
  }
};

// Ver conexiones del usuario
exports.verConexiones = async (req, res) => {
  try {
    const conexiones = await userService.verConexiones(req.params.id);
    res.status(200).json(conexiones);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener conexiones', error });
  }
};

// Cambiar estado del usuario
exports.cambiarEstado = async (req, res) => {
  try {
    const actualizado = await userService.cambiarEstado(req.params.id, req.body);
    if (!actualizado) return res.status(404).json({ message: 'Usuario no encontrado' });
    res.status(200).json({ message: 'Estado del usuario actualizado' });
  } catch (error) {
    res.status(500).json({ message: 'Error al cambiar estado', error });
  }
};
