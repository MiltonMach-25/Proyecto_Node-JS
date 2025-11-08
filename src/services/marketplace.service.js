const { db } = require('../config/db.config');

// Listar todos los productos
exports.findAll = async () => {
  const [rows] = await db.execute('SELECT * FROM productos ORDER BY id DESC');
  return rows;
};

// Buscar producto por ID
exports.findById = async (id) => {
  const [rows] = await db.execute('SELECT * FROM productos WHERE id = ?', [id]);
  return rows[0];
};

// Crear nuevo producto
exports.create = async ({ nombre, descripcion, precio, categoria }) => {
  const [result] = await db.execute(
    'INSERT INTO productos (nombre, descripcion, precio, categoria, fecha_creacion) VALUES (?, ?, ?, ?, NOW())',
    [nombre, descripcion, precio, categoria]
  );
  return { id: result.insertId, nombre, descripcion, precio, categoria };
};

// Editar producto existente
exports.update = async (id, { nombre, descripcion, precio, categoria }) => {
  const [result] = await db.execute(
    'UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, categoria = ? WHERE id = ?',
    [nombre, descripcion, precio, categoria, id]
  );
  return result.affectedRows > 0;
};

// Eliminar producto
exports.remove = async (id) => {
  const [result] = await db.execute('DELETE FROM productos WHERE id = ?', [id]);
  return result.affectedRows > 0;
};

// Ver carrito de usuario
exports.carrito = async (userId) => {
  const [rows] = await db.execute(
    'SELECT c.id, p.nombre, p.precio, c.cantidad FROM carrito c JOIN productos p ON c.id_producto = p.id WHERE c.id_usuario = ?',
    [userId]
  );
  return rows;
};

// Registrar pago
exports.pago = async ({ id_usuario, total, metodo_pago }) => {
  const [result] = await db.execute(
    'INSERT INTO pagos (id_usuario, total, metodo_pago, fecha_pago) VALUES (?, ?, ?, NOW())',
    [id_usuario, total, metodo_pago]
  );
  return { id_pago: result.insertId, id_usuario, total, metodo_pago };
};

// Historial de compras del usuario
exports.historial = async (userId) => {
  const [rows] = await db.execute(
    'SELECT * FROM pagos WHERE id_usuario = ? ORDER BY fecha_pago DESC',
    [userId]
  );
  return rows;
};
