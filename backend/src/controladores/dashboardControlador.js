// Controlador de dashboard
const dashboardServicio = require('../servicios/dashboardServicio');

const dashboardControlador = {
    // GET /api/dashboard/resumen
    async obtenerResumen(req, res, next) {
        try {
            const resumen = await dashboardServicio.obtenerResumen(req.usuario.id);

            res.json(resumen);
        } catch (error) {
            next(error);
        }
    },

    // GET /api/dashboard/alertas
    async obtenerAlertas(req, res, next) {
        try {
            const alertas = await dashboardServicio.obtenerAlertas(req.usuario.id);

            res.json(alertas);
        } catch (error) {
            next(error);
        }
    }
};

module.exports = dashboardControlador;
