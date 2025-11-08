const comunidadService = require('../services/comunidad.service');

// Ver publicaciones
exports.verComunidad = async (req, res) => {
  try {
    const data = await comunidadService.verComunidad();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener publicaciones', error });
  }
};

// Crear publicación
exports.crearPublicacion = async (req, res) => {
  try {
    const data = await comunidadService.crearPublicacion(req.body);
    res.status(201).json({ message: 'Publicación creada correctamente', data });
  } catch (error) {
    res.status(500).json({ message: 'Error al crear publicación', error });
  }
};

// Ver comentarios
exports.verComentarios = async (req, res) => {
  try {
    const comentarios = await comunidadService.verComentarios(req.params.id);
    res.status(200).json(comentarios);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener comentarios', error });
  }
};

// Ver grupos
exports.verGrupos = async (req, res) => {
  try {
    const grupos = await comunidadService.verGrupos();
    res.status(200).json(grupos);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener grupos', error });
  }
};

// Unirse a grupo
exports.unirse = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioId = req.user.id_usuario;
    const unido = await comunidadService.unirse(id, usuarioId);
    res.status(200).json(unido);
  } catch (error) {
    res.status(500).json({ message: 'Error al unirse al grupo', error });
  }
};

// Salir de grupo
exports.salir = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioId = req.user.id_usuario;
    const salido = await comunidadService.salir(id, usuarioId);
    res.status(200).json(salido);
  } catch (error) {
    res.status(500).json({ message: 'Error al salir del grupo', error });
  }
};

// Reaccionar
exports.reaccionar = async (req, res) => {
  try {
    const { id } = req.params;
    const data = await comunidadService.reaccionar(id, req.body);
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error al registrar reacción', error });
  }
};

// Ver mensajes
exports.verMensajes = async (req, res) => {
  try {
    const mensajes = await comunidadService.verMensajes(req.params.usuarioId);
    res.status(200).json(mensajes);
  } catch (error) {
    res.status(500).json({ message: 'Error al obtener mensajes', error });
  }
};
