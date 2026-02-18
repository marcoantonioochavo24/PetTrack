// Controlador de registros de salud
const registroServicio = require('../servicios/registroServicio');

const registroControlador = {
    // GET /api/registros/:mascotaId
    async obtenerPorMascota(req, res, next) {
        try {
            const { mascotaId } = req.params;
            const { tipo, desde, hasta } = req.query;

            const filtros = {};
            if (tipo) filtros.tipo = tipo;
            if (desde) filtros.desde = desde;
            if (hasta) filtros.hasta = hasta;

            const registros = await registroServicio.obtenerPorMascota(
                mascotaId,
                req.usuario.id,
                filtros
            );

            res.json(registros);
        } catch (error) {
            next(error);
        }
    },

    // POST /api/registros/:mascotaId
    async crear(req, res, next) {
        try {
            const { mascotaId } = req.params;

            const registro = await registroServicio.crear(
                mascotaId,
                req.usuario.id,
                req.body
            );

            res.status(201).json({
                mensaje: 'Registro creado exitosamente',
                registro
            });
        } catch (error) {
            next(error);
        }
    },

    // PUT /api/registros/:mascotaId/:id
    async actualizar(req, res, next) {
        try {
            const { mascotaId, id } = req.params;

            const registro = await registroServicio.actualizar(
                id,
                mascotaId,
                req.usuario.id,
                req.body
            );

            res.json({
                mensaje: 'Registro actualizado exitosamente',
                registro
            });
        } catch (error) {
            next(error);
        }
    },

    // DELETE /api/registros/:mascotaId/:id
    async eliminar(req, res, next) {
        try {
            const { mascotaId, id } = req.params;

            const resultado = await registroServicio.eliminar(
                id,
                mascotaId,
                req.usuario.id
            );

            res.json(resultado);
        } catch (error) {
            next(error);
        }
    },

    // GET /api/registros/:mascotaId/pesos
    async obtenerPesos(req, res, next) {
        try {
            const { mascotaId } = req.params;

            const pesos = await registroServicio.obtenerPesos(
                mascotaId,
                req.usuario.id
            );

            res.json(pesos);
        } catch (error) {
            next(error);
        }
    }
};

module.exports = registroControlador;
