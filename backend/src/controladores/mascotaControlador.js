// Controlador de mascotas
const mascotaServicio = require('../servicios/mascotaServicio');

const mascotaControlador = {
    // GET /api/mascotas
    async obtenerMascotas(req, res, next) {
        try {
            console.log(`[DEBUG] Obteniendo mascotas para usuario: ${req.usuario.id}`);
            const mascotas = await mascotaServicio.obtenerTodas(req.usuario.id);
            console.log(`[DEBUG] Mascotas encontradas: ${mascotas.length}`);
            res.json(mascotas);
        } catch (error) {
            next(error);
        }
    },

    // POST /api/mascotas
    async crearMascota(req, res, next) {
        try {
            console.log(`[DEBUG] Creando mascota para usuario: ${req.usuario.id}`);
            const datos = req.body;
            console.log('[DEBUG] Datos recibidos:', datos);
            if (req.file) {
                const urlBase = `${req.protocol}://${req.get('host')}/uploads/`;
                datos.fotoUrl = urlBase + req.file.filename;
            }

            const mascota = await mascotaServicio.crear(req.usuario.id, datos);

            res.status(201).json({
                mensaje: 'Mascota creada correctamente',
                mascota
            });
        } catch (error) {
            next(error);
        }
    },

    // GET /api/mascotas/:id
    async obtenerMascota(req, res, next) {
        try {
            const mascota = await mascotaServicio.obtenerPorId(req.params.id, req.usuario.id);
            res.json(mascota);
        } catch (error) {
            next(error);
        }
    },

    // PUT /api/mascotas/:id
    async actualizarMascota(req, res, next) {
        try {
            const datos = req.body;
            if (req.file) {
                const urlBase = `${req.protocol}://${req.get('host')}/uploads/`;
                datos.fotoUrl = urlBase + req.file.filename;
            }

            const mascota = await mascotaServicio.actualizar(req.params.id, req.usuario.id, datos);

            res.json({
                mensaje: 'Mascota actualizada correctamente',
                mascota
            });
        } catch (error) {
            next(error);
        }
    },

    // DELETE /api/mascotas/:id
    async eliminarMascota(req, res, next) {
        try {
            const resultado = await mascotaServicio.eliminar(req.params.id, req.usuario.id);
            res.json(resultado);
        } catch (error) {
            next(error);
        }
    }
};

module.exports = mascotaControlador;
