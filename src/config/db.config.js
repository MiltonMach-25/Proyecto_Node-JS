require('dotenv').config();
const mysql = require('mysql2/promise');

// Crear el pool de conexiones
const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'RelaxifyDB',
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Probar conexión a la base de datos
const connectDB = async () => {
  try {
    const connection = await db.getConnection();
    console.log(`Conectado correctamente a MySQL (${process.env.DB_NAME})`);
    connection.release();
  } catch (err) {
    console.error('Error al conectar con MySQL:', err.message);
    throw err;
  }
};

// Función para ejecutar consultas seguras
const query = async (sql, params = []) => {
  try {
    const [rows] = await db.execute(sql, params);
    return rows;
  } catch (err) {
    console.error('Error ejecutando query:', err.message);
    throw err;
  }
};

// Configuración de JWT
const jwtConfig = {
  secret: process.env.JWT_SECRET || 'clave_de_respaldo_relaxify',
  expiresIn: process.env.JWT_EXPIRES_IN || '24h',
};

module.exports = { db, connectDB, query, jwtConfig };
