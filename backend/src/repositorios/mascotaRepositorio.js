// Repositorio de mascotas - Capa de acceso a datos
const { pool } = require('../config/database');

const mascotaRepositorio = {
    // Crear una nueva mascota
    async crear(datos) {
        const { usuarioId, nombre, especie, raza, fechaNacimiento, sexo, chip, color, esterilizado, fotoUrl, notas } = datos;

        const [resultado] = await pool.execute(
            `INSERT INTO mascotas 
       (usuario_id, nombre, especie, raza, fecha_nacimiento, sexo, chip, color, esterilizado, foto_url, notas) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [usuarioId, nombre, especie, raza, fechaNacimiento, sexo, chip, color, esterilizado, fotoUrl, notas]
        );

        return resultado.insertId;
    },

    // Obtener todas las mascotas de un usuario
    async obtenerPorUsuario(usuarioId) {
        const [mascotas] = await pool.execute(
            `SELECT * FROM mascotas WHERE usuario_id = ? ORDER BY created_at DESC`,
            [usuarioId]
        );
        return mascotas;
    },

    // Obtener una mascota por ID
    async obtenerPorId(id, usuarioId) {
        const [mascotas] = await pool.execute(
            `SELECT * FROM mascotas WHERE id = ? AND usuario_id = ?`,
            [id, usuarioId]
        );
        return mascotas[0];
    },

    // Actualizar una mascota
    async actualizar(id, usuarioId, datos) {
        const { nombre, especie, raza, fechaNacimiento, sexo, chip, color, esterilizado, fotoUrl, notas } = datos;

        await pool.execute(
            `UPDATE mascotas 
       SET nombre = ?, especie = ?, raza = ?, fecha_nacimiento = ?, sexo = ?, 
           chip = ?, color = ?, esterilizado = ?, foto_url = ?, notas = ?
       WHERE id = ? AND usuario_id = ?`,
            [nombre, especie, raza, fechaNacimiento, sexo, chip, color, esterilizado, fotoUrl, notas, id, usuarioId]
        );
    },

    // Eliminar una mascota
    async eliminar(id, usuarioId) {
        const [resultado] = await pool.execute(
            `DELETE FROM mascotas WHERE id = ? AND usuario_id = ?`,
            [id, usuarioId]
        );
        return resultado.affectedRows > 0;
    },

    // Contar mascotas de un usuario
    async contarPorUsuario(usuarioId) {
        const [resultado] = await pool.execute(
            `SELECT COUNT(*) as total FROM mascotas WHERE usuario_id = ?`,
            [usuarioId]
        );
        return resultado[0].total;
    }
};

module.exports = mascotaRepositorio;
