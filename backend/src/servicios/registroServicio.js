// Servicio de registros de salud - Lógica de negocio
const registroRepositorio = require('../repositorios/registroRepositorio');
const mascotaRepositorio = require('../repositorios/mascotaRepositorio');

const registroServicio = {
    // Crear un nuevo registro de salud
    async crear(mascotaId, usuarioId, datos) {
        // Verificar que la mascota pertenece al usuario
        const mascota = await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
        if (!mascota) {
            throw new Error('Mascota no encontrada');
        }

        // Validaciones
        if (!datos.tipo || !['vacuna', 'visita', 'peso', 'tratamiento', 'nota'].includes(datos.tipo)) {
            throw new Error('El tipo de registro no es válido');
        }

        if (!datos.fecha) {
            throw new Error('La fecha es obligatoria');
        }

        if (!datos.titulo || datos.titulo.trim() === '') {
            throw new Error('El título es obligatorio');
        }

        // Preparar datos
        const datosRegistro = {
            tipo: datos.tipo,
            fecha: datos.fecha,
            titulo: datos.titulo.trim(),
            descripcion: datos.descripcion || null,
            veterinario: datos.veterinario || null,
            clinica: datos.clinica || null,
            coste: datos.coste || null,
            valorNumerico: datos.valorNumerico || null,
            proximaFecha: datos.proximaFecha || null
        };

        const registroId = await registroRepositorio.crear(mascotaId, datosRegistro);
        return await registroRepositorio.obtenerPorId(registroId, mascotaId);
    },

    // Obtener registros de una mascota con filtros
    async obtenerPorMascota(mascotaId, usuarioId, filtros) {
        // Verificar que la mascota pertenece al usuario
        const mascota = await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
        if (!mascota) {
            throw new Error('Mascota no encontrada');
        }

        return await registroRepositorio.obtenerPorMascota(mascotaId, filtros);
    },

    // Obtener un registro por ID
    async obtenerPorId(registroId, mascotaId, usuarioId) {
        // Verificar que la mascota pertenece al usuario
        const mascota = await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
        if (!mascota) {
            throw new Error('Mascota no encontrada');
        }

        const registro = await registroRepositorio.obtenerPorId(registroId, mascotaId);
        if (!registro) {
            throw new Error('Registro no encontrado');
        }

        return registro;
    },

    // Actualizar un registro
    async actualizar(registroId, mascotaId, usuarioId, datos) {
        // Verificar que la mascota pertenece al usuario
        const mascota = await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
        if (!mascota) {
            throw new Error('Mascota no encontrada');
        }

        // Verificar que el registro existe
        const registroExistente = await registroRepositorio.obtenerPorId(registroId, mascotaId);
        if (!registroExistente) {
            throw new Error('Registro no encontrado');
        }

        // Validaciones
        if (datos.tipo && !['vacuna', 'visita', 'peso', 'tratamiento', 'nota'].includes(datos.tipo)) {
            throw new Error('El tipo de registro no es válido');
        }

        if (datos.titulo && datos.titulo.trim() === '') {
            throw new Error('El título no puede estar vacío');
        }

        // Preparar datos
        const datosActualizados = {
            tipo: datos.tipo || registroExistente.tipo,
            fecha: datos.fecha || registroExistente.fecha,
            titulo: datos.titulo || registroExistente.titulo,
            descripcion: datos.descripcion !== undefined ? datos.descripcion : registroExistente.descripcion,
            veterinario: datos.veterinario !== undefined ? datos.veterinario : registroExistente.veterinario,
            clinica: datos.clinica !== undefined ? datos.clinica : registroExistente.clinica,
            coste: datos.coste !== undefined ? datos.coste : registroExistente.coste,
            valorNumerico: datos.valorNumerico !== undefined ? datos.valorNumerico : registroExistente.valor_numerico,
            proximaFecha: datos.proximaFecha !== undefined ? datos.proximaFecha : registroExistente.proxima_fecha
        };

        await registroRepositorio.actualizar(registroId, mascotaId, datosActualizados);
        return await registroRepositorio.obtenerPorId(registroId, mascotaId);
    },

    // Eliminar un registro
    async eliminar(registroId, mascotaId, usuarioId) {
        // Verificar que la mascota pertenece al usuario
        const mascota = await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
        if (!mascota) {
            throw new Error('Mascota no encontrada');
        }

        const eliminado = await registroRepositorio.eliminar(registroId, mascotaId);
        if (!eliminado) {
            throw new Error('Registro no encontrado');
        }

        return { mensaje: 'Registro eliminado correctamente' };
    },

    // Obtener registros de peso para gráfica
    async obtenerPesos(mascotaId, usuarioId) {
        // Verificar que la mascota pertenece al usuario
        const mascota = await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
        if (!mascota) {
            throw new Error('Mascota no encontrada');
        }

        return await registroRepositorio.obtenerPesos(mascotaId);
    }
};

module.exports = registroServicio;
