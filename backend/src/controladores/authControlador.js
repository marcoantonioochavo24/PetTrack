// Controlador de autenticación
const authServicio = require('../servicios/authServicio');

const authControlador = {
    // POST /api/auth/registro
    async registro(req, res, next) {
        try {
            const { nombre, email, password } = req.body;
            if (!nombre || !email || !password) {
                return res.status(400).json({ error: 'Todos los campos son obligatorios' });
            }
            const resultado = await authServicio.registrar(nombre, email, password);
            res.status(201).json({ mensaje: 'Usuario registrado exitosamente', ...resultado });
        } catch (error) {
            next(error);
        }
    },

    // POST /api/auth/login
    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            if (!email || !password) {
                return res.status(400).json({ error: 'Email y contraseña son obligatorios' });
            }
            const resultado = await authServicio.login(email, password);
            res.json({ mensaje: 'Inicio de sesión exitoso', ...resultado });
        } catch (error) {
            next(error);
        }
    },

    // GET /api/auth/perfil
    async obtenerPerfil(req, res, next) {
        try {
            const perfil = await authServicio.obtenerPerfil(req.usuario.id);
            res.json(perfil);
        } catch (error) {
            next(error);
        }
    },

    // PUT /api/auth/perfil
    async actualizarPerfil(req, res, next) {
        try {
            const { nombre, email, avatar_url } = req.body;
            if (!nombre) {
                return res.status(400).json({ error: 'El nombre es obligatorio' });
            }
            const resultado = await authServicio.actualizarPerfil(req.usuario.id, { nombre, email, avatar_url });
            res.json({ mensaje: 'Perfil actualizado', usuario: resultado });
        } catch (error) {
            next(error);
        }
    }
};

module.exports = authControlador;
