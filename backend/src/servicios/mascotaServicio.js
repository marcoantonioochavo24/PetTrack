// Servicio de mascotas - Lógica de negocio
const mascotaRepositorio = require('../repositorios/mascotaRepositorio');

const mascotaServicio = {
    // Crear una nueva mascota
    async crear(usuarioId, datos) {
        // Validaciones
        if (!datos.nombre || datos.nombre.trim() === '') {
            throw new Error('El nombre de la mascota es obligatorio');
        }

        if (!datos.especie || !['perro', 'gato', 'otro'].includes(datos.especie)) {
            throw new Error('La especie debe ser perro, gato u otro');
        }

        // Preparar datos
        const datosMascota = {
            usuarioId,
            nombre: datos.nombre.trim(),
            especie: datos.especie,
            raza: datos.raza || null,
            fechaNacimiento: datos.fechaNacimiento || null,
            sexo: datos.sexo || null,
            chip: datos.chip || null,
            color: datos.color || null,
            esterilizado: datos.esterilizado || false,
            fotoUrl: datos.fotoUrl || null,
            notas: datos.notas || null
        };

        const mascotaId = await mascotaRepositorio.crear(datosMascota);
        return await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
    },

    // Obtener todas las mascotas del usuario
    async obtenerTodas(usuarioId) {
        const mascotas = await mascotaRepositorio.obtenerPorUsuario(usuarioId);

        // Calcular edad para cada mascota
        return mascotas.map(mascota => ({
            ...mascota,
            edad: this.calcularEdad(mascota.fecha_nacimiento)
        }));
    },

    // Obtener una mascota por ID
    async obtenerPorId(mascotaId, usuarioId) {
        const mascota = await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);

        if (!mascota) {
            throw new Error('Mascota no encontrada');
        }

        return {
            ...mascota,
            edad: this.calcularEdad(mascota.fecha_nacimiento)
        };
    },

    // Actualizar una mascota
    async actualizar(mascotaId, usuarioId, datos) {
        // Verificar que la mascota existe
        const mascotaExistente = await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
        if (!mascotaExistente) {
            throw new Error('Mascota no encontrada');
        }

        // Validaciones
        if (datos.nombre && datos.nombre.trim() === '') {
            throw new Error('El nombre no puede estar vacío');
        }

        if (datos.especie && !['perro', 'gato', 'otro'].includes(datos.especie)) {
            throw new Error('La especie debe ser perro, gato u otro');
        }

        // Preparar datos
        const datosActualizados = {
            nombre: datos.nombre || mascotaExistente.nombre,
            especie: datos.especie || mascotaExistente.especie,
            raza: datos.raza !== undefined ? datos.raza : mascotaExistente.raza,
            fechaNacimiento: datos.fechaNacimiento !== undefined ? datos.fechaNacimiento : mascotaExistente.fecha_nacimiento,
            sexo: datos.sexo !== undefined ? datos.sexo : mascotaExistente.sexo,
            chip: datos.chip !== undefined ? datos.chip : mascotaExistente.chip,
            color: datos.color !== undefined ? datos.color : mascotaExistente.color,
            esterilizado: datos.esterilizado !== undefined ? datos.esterilizado : mascotaExistente.esterilizado,
            fotoUrl: datos.fotoUrl !== undefined ? datos.fotoUrl : mascotaExistente.foto_url,
            notas: datos.notas !== undefined ? datos.notas : mascotaExistente.notas
        };

        await mascotaRepositorio.actualizar(mascotaId, usuarioId, datosActualizados);
        return await mascotaRepositorio.obtenerPorId(mascotaId, usuarioId);
    },

    // Eliminar una mascota
    async eliminar(mascotaId, usuarioId) {
        const eliminada = await mascotaRepositorio.eliminar(mascotaId, usuarioId);

        if (!eliminada) {
            throw new Error('Mascota no encontrada');
        }

        return { mensaje: 'Mascota eliminada correctamente' };
    },

    // Calcular edad de la mascota
    calcularEdad(fechaNacimiento) {
        if (!fechaNacimiento) return null;

        const hoy = new Date();
        const nacimiento = new Date(fechaNacimiento);

        let años = hoy.getFullYear() - nacimiento.getFullYear();
        let meses = hoy.getMonth() - nacimiento.getMonth();

        if (meses < 0) {
            años--;
            meses += 12;
        }

        if (años === 0) {
            return `${meses} ${meses === 1 ? 'mes' : 'meses'}`;
        } else if (meses === 0) {
            return `${años} ${años === 1 ? 'año' : 'años'}`;
        } else {
            return `${años} ${años === 1 ? 'año' : 'años'} y ${meses} ${meses === 1 ? 'mes' : 'meses'}`;
        }
    }
};

module.exports = mascotaServicio;
