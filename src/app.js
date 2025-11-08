require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db.config');
const verifyToken = require('./middleware/auth.middleware');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Rutas
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const relaxRoutes = require('./routes/relax.routes');
const datosRoutes = require('./routes/datos.routes');
const conductorRoutes = require('./routes/conductor.routes');
const alertasRoutes = require('./routes/alertas.routes');
const estadisticasRoutes = require('./routes/estadisticas.routes');
const comunidadRoutes = require('./routes/comunidad.routes');
const blogRoutes = require('./routes/blog.routes');
const eventosRoutes = require('./routes/eventos.routes');
const marketplaceRoutes = require('./routes/marketplace.routes');
const innovacionRoutes = require('./routes/innovacion.routes');
const extrasRoutes = require('./routes/extras.routes');

app.get('/', (req, res) => {
  res.send('API Relaxify funcionando correctamente');
});

app.use('/api/auth', authRoutes); // público (login y registro) 
app.use('/api/user', verifyToken, userRoutes);
app.use('/api/relax', verifyToken, relaxRoutes);
app.use('/api/datos', verifyToken, datosRoutes);
app.use('/api/conductor', verifyToken, conductorRoutes);
app.use('/api/alertas', verifyToken, alertasRoutes);
app.use('/api/estadisticas', verifyToken, estadisticasRoutes);
app.use('/api/comunidad', verifyToken, comunidadRoutes);
app.use('/api/blog', verifyToken, blogRoutes);
app.use('/api/eventos', verifyToken, eventosRoutes);
app.use('/api/marketplace', verifyToken, marketplaceRoutes);
app.use('/api/innovacion', verifyToken, innovacionRoutes);
app.use('/api/extras', verifyToken, extrasRoutes);

app.use((req, res) => {
  res.status(404).json({ message: `Ruta ${req.originalUrl} no encontrada` });
});

app.use((err, req, res, next) => {
  console.error('Error interno del servidor:', err);
  res.status(500).json({ message: 'Error interno del servidor' });
});

app.listen(PORT, async () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  try {
    await connectDB();
    console.log('Conexión con MySQL OK');
  } catch (err) {
    console.error('Error conectando a BD:', err.message);
  }
});

module.exports = app;
