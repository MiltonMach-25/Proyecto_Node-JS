// Middleware de validación de token JWT

const jwt = require("jsonwebtoken");

module.exports = function (req, res, next) { 

    // 1. Verificar si llega el header Authorization
    const header = req.headers["authorization"];
    if (!header) {
        return res.status(403).json({ message: "Token requerido" });
    }

    // 2. Tomar la segunda parte del formato "Bearer token"
    const token = header.split(" ")[1];
    if (!token) {
        return res.status(403).json({ message: "Token vacío o incorrecto" });
    }

    try {
        // 3. Validar token con la clave del .env
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 4. Guardar el ID del usuario para las rutas protegidas
        req.userId = decoded.id;

        // 5. Continuar si el token es válido
        next();

    } catch (error) {
        return res.status(401).json({ message: "Token inválido o expirado" });
    }
};