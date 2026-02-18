// Middleware de autenticación JWT
const jwt = require('jsonwebtoken');

const verificarToken = (req, res, next) => {
    // Obtener el token del header Authorization
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Formato: "Bearer TOKEN"

    if (!token) {
        return res.status(401).json({
            error: 'Acceso denegado. No se proporcionó token de autenticación.'
        });
    }

    try {
        // Verificar y decodificar el token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Añadir los datos del usuario al request
        req.usuario = {
            id: decoded.id,
            email: decoded.email,
            nombre: decoded.nombre
        };

        next();
    } catch (error) {
        return res.status(403).json({
            error: 'Token inválido o expirado.'
        });
    }
};

module.exports = verificarToken;
