// Repositorio de usuarios - Capa de acceso a datos
const { pool } = require('../config/database');

const usuarioRepositorio = {
    // Crear un nuevo usuario
    async crear(nombre, email, passwordHash, avatarUrl = null) {
        const [resultado] = await pool.execute(
            'INSERT INTO usuarios (nombre, email, password, avatar_url) VALUES (?, ?, ?, ?)',
            [nombre, email, passwordHash, avatarUrl]
        );
        return resultado.insertId;
    },

    // Buscar usuario por email
    async buscarPorEmail(email) {
        const [usuarios] = await pool.execute(
            'SELECT * FROM usuarios WHERE email = ?',
            [email]
        );
        return usuarios[0];
    },

    // Buscar usuario por ID
    async buscarPorId(id) {
        const [usuarios] = await pool.execute(
            'SELECT id, nombre, email, avatar_url, created_at FROM usuarios WHERE id = ?',
            [id]
        );
        return usuarios[0];
    },

    // Actualizar perfil del usuario
    async actualizarPerfil(id, datos) {
        const campos = [];
        const valores = [];

        if (datos.nombre) { campos.push('nombre = ?'); valores.push(datos.nombre); }
        if (datos.email) { campos.push('email = ?'); valores.push(datos.email); }
        if (datos.avatar_url !== undefined) { campos.push('avatar_url = ?'); valores.push(datos.avatar_url || null); }

        if (campos.length === 0) return;

        valores.push(id);
        await pool.execute(
            `UPDATE usuarios SET ${campos.join(', ')} WHERE id = ?`,
            valores
        );
    }
};

module.exports = usuarioRepositorio;
