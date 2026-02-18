// Repositorio de registros de salud - Capa de acceso a datos
const { pool } = require('../config/database');

const registroRepositorio = {
    // Crear un nuevo registro de salud
    async crear(mascotaId, datos) {
        const { tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valorNumerico, proximaFecha } = datos;

        const [resultado] = await pool.execute(
            `INSERT INTO registros_salud 
       (mascota_id, tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valor_numerico, proxima_fecha) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [mascotaId, tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valorNumerico, proximaFecha]
        );

        return resultado.insertId;
    },

    // Obtener registros de una mascota con filtros opcionales
    async obtenerPorMascota(mascotaId, filtros = {}) {
        let query = 'SELECT * FROM registros_salud WHERE mascota_id = ?';
        const params = [mascotaId];

        // Filtro por tipo
        if (filtros.tipo) {
            query += ' AND tipo = ?';
            params.push(filtros.tipo);
        }

        // Filtro por rango de fechas
        if (filtros.desde) {
            query += ' AND fecha >= ?';
            params.push(filtros.desde);
        }

        if (filtros.hasta) {
            query += ' AND fecha <= ?';
            params.push(filtros.hasta);
        }

        query += ' ORDER BY fecha DESC';

        const [registros] = await pool.execute(query, params);
        return registros;
    },

    // Obtener un registro por ID
    async obtenerPorId(id, mascotaId) {
        const [registros] = await pool.execute(
            `SELECT * FROM registros_salud WHERE id = ? AND mascota_id = ?`,
            [id, mascotaId]
        );
        return registros[0];
    },

    // Actualizar un registro
    async actualizar(id, mascotaId, datos) {
        const { tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valorNumerico, proximaFecha } = datos;

        await pool.execute(
            `UPDATE registros_salud 
       SET tipo = ?, fecha = ?, titulo = ?, descripcion = ?, veterinario = ?, 
           clinica = ?, coste = ?, valor_numerico = ?, proxima_fecha = ?
       WHERE id = ? AND mascota_id = ?`,
            [tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valorNumerico, proximaFecha, id, mascotaId]
        );
    },

    // Eliminar un registro
    async eliminar(id, mascotaId) {
        const [resultado] = await pool.execute(
            `DELETE FROM registros_salud WHERE id = ? AND mascota_id = ?`,
            [id, mascotaId]
        );
        return resultado.affectedRows > 0;
    },

    // Obtener próximas vacunas de un usuario
    async obtenerProximasVacunas(usuarioId, limite = 5) {
        const [vacunas] = await pool.execute(
            `SELECT r.*, m.nombre as nombre_mascota, m.foto_url as foto_mascota
       FROM registros_salud r
       INNER JOIN mascotas m ON r.mascota_id = m.id
       WHERE m.usuario_id = ? 
         AND r.tipo = 'vacuna' 
         AND r.proxima_fecha IS NOT NULL
         AND r.proxima_fecha >= CURDATE()
       ORDER BY r.proxima_fecha ASC
       LIMIT ?`,
            [usuarioId, limite]
        );
        return vacunas;
    },

    // Obtener último registro de un usuario
    async obtenerUltimoRegistro(usuarioId) {
        const [registros] = await pool.execute(
            `SELECT r.*, m.nombre as nombre_mascota, m.foto_url as foto_mascota
       FROM registros_salud r
       INNER JOIN mascotas m ON r.mascota_id = m.id
       WHERE m.usuario_id = ?
       ORDER BY r.created_at DESC
       LIMIT 1`,
            [usuarioId]
        );
        return registros[0];
    },

    // Obtener registros de peso de una mascota
    async obtenerPesos(mascotaId) {
        const [pesos] = await pool.execute(
            `SELECT fecha, valor_numerico as peso 
       FROM registros_salud 
       WHERE mascota_id = ? AND tipo = 'peso' AND valor_numerico IS NOT NULL
       ORDER BY fecha ASC`,
            [mascotaId]
        );
        return pesos;
    }
};

module.exports = registroRepositorio;
