// Servicio de dashboard - Lógica de negocio
const mascotaRepositorio = require('../repositorios/mascotaRepositorio');
const registroRepositorio = require('../repositorios/registroRepositorio');

const dashboardServicio = {
    // Obtener resumen del dashboard
    async obtenerResumen(usuarioId) {
        // Total de mascotas
        const totalMascotas = await mascotaRepositorio.contarPorUsuario(usuarioId);

        // Próximas vacunas (próximos 30 días)
        const proximasVacunas = await registroRepositorio.obtenerProximasVacunas(usuarioId, 3);

        // Último registro
        const ultimoRegistro = await registroRepositorio.obtenerUltimoRegistro(usuarioId);

        return {
            totalMascotas,
            proximasVacunas: proximasVacunas.length,
            ultimoRegistro: ultimoRegistro ? {
                tipo: ultimoRegistro.tipo,
                titulo: ultimoRegistro.titulo,
                fecha: ultimoRegistro.fecha,
                mascota: ultimoRegistro.nombre_mascota
            } : null
        };
    },

    // Obtener alertas (vacunas próximas)
    async obtenerAlertas(usuarioId) {
        const proximasVacunas = await registroRepositorio.obtenerProximasVacunas(usuarioId, 5);

        return proximasVacunas.map(vacuna => ({
            id: vacuna.id,
            titulo: vacuna.titulo || vacuna.descripcion,
            mascota_id: vacuna.mascota_id,
            mascota_nombre: vacuna.nombre_mascota,
            fotoMascota: vacuna.foto_mascota,
            proxima_fecha: vacuna.proxima_fecha,
            diasRestantes: this.calcularDiasRestantes(vacuna.proxima_fecha)
        }));
    },

    // Calcular días restantes hasta una fecha
    calcularDiasRestantes(fecha) {
        const hoy = new Date();
        const fechaObjetivo = new Date(fecha);
        const diferencia = fechaObjetivo - hoy;
        const dias = Math.ceil(diferencia / (1000 * 60 * 60 * 24));
        return dias;
    }
};

module.exports = dashboardServicio;
