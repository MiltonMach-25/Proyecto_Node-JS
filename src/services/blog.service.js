const { db } = require('../config/db.config');

// Ver todos los artículos 
exports.verArticulos = async () => {
  const [rows] = await db.execute('SELECT * FROM blog ORDER BY fecha_publicacion DESC');
  return rows;
};

// Crear nuevo artículo 
exports.crearArticulo = async ({ titulo, contenido, categoria, autor_id }) => {
  const [result] = await db.execute(
    'INSERT INTO blog (titulo, contenido, categoria, autor_id, fecha_publicacion) VALUES (?, ?, ?, ?, NOW())',
    [titulo, contenido, categoria, autor_id]
  );
  return { id: result.insertId, titulo, categoria, autor_id };
};

// Editar artículo 
exports.editarArticulo = async (id, { titulo, contenido, categoria }) => {
  const [result] = await db.execute(
    'UPDATE blog SET titulo = ?, contenido = ?, categoria = ? WHERE id = ?',
    [titulo, contenido, categoria, id]
  );
  return result.affectedRows > 0;
};

// Eliminar artículo 
exports.eliminarArticulo = async (id) => {
  const [result] = await db.execute('DELETE FROM blog WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// Ver categorías 
exports.verCategorias = async () => {
  const [rows] = await db.execute('SELECT DISTINCT categoria FROM blog');
  return rows;
};

// Ver comentarios 
exports.verComentarios = async () => {
  const [rows] = await db.execute('SELECT * FROM comentarios ORDER BY fecha DESC');
  return rows;
};
