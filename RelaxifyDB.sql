-- ===============================================
-- BASE DE DATOS RELAXIFY - VERSIÓN FINAL COMPLETA
-- ===============================================

DROP DATABASE IF EXISTS RelaxifyDB;
CREATE DATABASE RelaxifyDB;
USE RelaxifyDB;

-- Usuarios, Roles y Sesiones
CREATE TABLE Usuarios (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(200) NOT NULL,
    correo VARCHAR(180) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    telefono VARCHAR(40),
    estado TINYINT(1) DEFAULT 1,
    creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

USE RelaxifyDB;

CREATE TABLE IF NOT EXISTS Contenido (
  id_contenido INT AUTO_INCREMENT PRIMARY KEY,
  seccion VARCHAR(150),
  titulo VARCHAR(255),
  contenido TEXT,
  creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO Contenido (seccion, titulo, contenido)
VALUES 
('Inicio','Sobre Relaxify','Relaxify: Bienestar mental mediante relajación digital adaptativa. Relaxify es un sistema creado para promover el equilibrio emocional y la salud mental mediante experiencias digitales de relajación. Combina técnicas guiadas, análisis adaptativo y herramientas de seguimiento.'),
('Objetivos','Objetivos del proyecto','Objetivo general: Crear un sistema que promueva la salud mental a través de experiencias digitales adaptativas. Objetivos específicos: Diseñar la arquitectura técnica, implementar experiencias personalizadas, desarrollar el panel RelatSafe, pruebas, seguridad.');

CREATE TABLE Roles (
    id_rol INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) UNIQUE,
    descripcion VARCHAR(200)
);

CREATE TABLE UsuarioRoles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    id_rol INT,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (id_rol) REFERENCES Roles(id_rol)
);

CREATE TABLE Sesiones (
    id_sesion INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    inicio DATETIME,
    fin DATETIME,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE TokensAcceso (
    id_token INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    token VARCHAR(400),
    expira DATETIME,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- Relaxify (Categorías, Actividades, Progreso)
CREATE TABLE CategoriasRelax (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150),
    descripcion TEXT
);

CREATE TABLE ActividadesRelax (
    id_actividad INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(200),
    descripcion TEXT,
    duracion INT,
    id_categoria INT,
    FOREIGN KEY (id_categoria) REFERENCES CategoriasRelax(id_categoria)
);

CREATE TABLE SesionesRelax (
    id_relax INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    id_actividad INT,
    completado TINYINT(1) DEFAULT 0,
    fecha DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (id_actividad) REFERENCES ActividadesRelax(id_actividad)
);

CREATE TABLE ProgresoRelax (
    id_progreso INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    id_actividad INT,
    nivel VARCHAR(50),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (id_actividad) REFERENCES ActividadesRelax(id_actividad)
);

-- Dispositivos y Datos Biométricos
CREATE TABLE Dispositivos (
    id_dispositivo INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    nombre VARCHAR(150),
    clave VARCHAR(400),
    creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE DatosBiometricos (
    id_dato INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    tipo VARCHAR(100),
    valor VARCHAR(200),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- Alertas
CREATE TABLE TiposAlertas (
    id_tipo INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    descripcion VARCHAR(200)
);

CREATE TABLE Alertas (
    id_alerta INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    id_tipo INT,
    mensaje TEXT,
    estado VARCHAR(40) DEFAULT 'nuevo',
    creado TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario),
    FOREIGN KEY (id_tipo) REFERENCES TiposAlertas(id_tipo)
);

-- Comunidades
CREATE TABLE Comunidades (
    id_comunidad INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(150),
    descripcion TEXT,
    id_owner INT,
    FOREIGN KEY (id_owner) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE ComunidadMiembros (
    id_miembro INT AUTO_INCREMENT PRIMARY KEY,
    id_comunidad INT,
    id_usuario INT,
    rol VARCHAR(50),
    FOREIGN KEY (id_comunidad) REFERENCES Comunidades(id_comunidad),
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE ComunidadPublicaciones (
    id_publicacion INT AUTO_INCREMENT PRIMARY KEY,
    id_comunidad INT,
    id_usuario INT,
    titulo VARCHAR(200),
    contenido TEXT,
    FOREIGN KEY (id_comunidad) REFERENCES Comunidades(id_comunidad),
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE ComunidadComentarios (
    id_comentario INT AUTO_INCREMENT PRIMARY KEY,
    id_publicacion INT,
    id_usuario INT,
    contenido TEXT,
    FOREIGN KEY (id_publicacion) REFERENCES ComunidadPublicaciones(id_publicacion),
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE ComunidadReacciones (
    id_reaccion INT AUTO_INCREMENT PRIMARY KEY,
    id_publicacion INT,
    id_usuario INT,
    tipo VARCHAR(50),
    FOREIGN KEY (id_publicacion) REFERENCES ComunidadPublicaciones(id_publicacion),
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- Eventos
CREATE TABLE Eventos (
    id_evento INT AUTO_INCREMENT PRIMARY KEY,
    titulo VARCHAR(180),
    descripcion TEXT,
    lugar VARCHAR(150),
    inicio DATETIME,
    fin DATETIME,
    id_creador INT,
    FOREIGN KEY (id_creador) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE ParticipantesEvento (
    id_participante INT AUTO_INCREMENT PRIMARY KEY,
    id_evento INT,
    id_usuario INT,
    FOREIGN KEY (id_evento) REFERENCES Eventos(id_evento),
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

-- Sistema y otros módulos
CREATE TABLE ConfiguracionesSistema (
    id_config INT AUTO_INCREMENT PRIMARY KEY,
    clave VARCHAR(100) UNIQUE,
    valor TEXT
);

CREATE TABLE Notificaciones (
    id_notificacion INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    mensaje TEXT,
    leido TINYINT(1) DEFAULT 0,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE Archivos (
    id_archivo INT AUTO_INCREMENT PRIMARY KEY,
    id_usuario INT,
    nombre VARCHAR(200),
    ruta VARCHAR(255),
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (id_usuario) REFERENCES Usuarios(id_usuario)
);

CREATE TABLE LogsAPI (
    id_log INT AUTO_INCREMENT PRIMARY KEY,
    endpoint VARCHAR(200),
    metodo VARCHAR(20),
    estado INT,
    fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
