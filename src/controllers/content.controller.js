const { query } = require('../config/db.config');

exports.getAll = async (req, res) => {
    try {
        const rows = await query('SELECT id_contenido, seccion, titulo, contenido FROM Contenido ORDER BY id_contenido');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: 'Error al obtener contenido' });
    }
};
