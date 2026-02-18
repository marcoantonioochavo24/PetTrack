// Servicio de autenticación - Lógica de negocio
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const usuarioRepositorio = require('../repositorios/usuarioRepositorio');

const authServicio = {
    // Registrar un nuevo usuario
    async registrar(nombre, email, password) {
        const usuarioExistente = await usuarioRepositorio.buscarPorEmail(email);
        if (usuarioExistente) {
            throw new Error('El email ya está registrado');
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            throw new Error('El formato del email no es válido');
        }

        if (password.length < 6) {
            throw new Error('La contraseña debe tener al menos 6 caracteres');
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const usuarioId = await usuarioRepositorio.crear(nombre, email, passwordHash);

        const token = jwt.sign(
            { id: usuarioId, email, nombre },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return {
            usuario: { id: usuarioId, nombre, email, avatar_url: null },
            token
        };
    },

    // Iniciar sesión
    async login(email, password) {
        const usuario = await usuarioRepositorio.buscarPorEmail(email);
        if (!usuario) {
            throw new Error('Credenciales incorrectas');
        }

        const passwordValida = await bcrypt.compare(password, usuario.password);
        if (!passwordValida) {
            throw new Error('Credenciales incorrectas');
        }

        const token = jwt.sign(
            { id: usuario.id, email: usuario.email, nombre: usuario.nombre },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return {
            usuario: {
                id: usuario.id,
                nombre: usuario.nombre,
                email: usuario.email,
                avatar_url: usuario.avatar_url,
                creado_en: usuario.created_at
            },
            token
        };
    },

    // Obtener perfil del usuario
    async obtenerPerfil(usuarioId) {
        const usuario = await usuarioRepositorio.buscarPorId(usuarioId);
        if (!usuario) {
            throw new Error('Usuario no encontrado');
        }

        return {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            avatar_url: usuario.avatar_url,
            creado_en: usuario.created_at
        };
    },

    // Actualizar perfil
    async actualizarPerfil(usuarioId, datos) {
        await usuarioRepositorio.actualizarPerfil(usuarioId, datos);
        const usuario = await usuarioRepositorio.buscarPorId(usuarioId);
        return {
            id: usuario.id,
            nombre: usuario.nombre,
            email: usuario.email,
            avatar_url: usuario.avatar_url
        };
    }
};

module.exports = authServicio;
