// Servicio de registros de salud
import api from './api';

const registroService = {
    // Obtener registros de una mascota con filtros opcionales
    async obtenerPorMascota(mascotaId, filtros = {}) {
        const params = new URLSearchParams();
        if (filtros.tipo) params.append('tipo', filtros.tipo);
        if (filtros.desde) params.append('desde', filtros.desde);
        if (filtros.hasta) params.append('hasta', filtros.hasta);

        const response = await api.get(`/api/registros/${mascotaId}?${params}`);
        return response.data;
    },

    // Crear nuevo registro
    async crear(mascotaId, datos) {
        const response = await api.post(`/api/registros/${mascotaId}`, datos);
        return response.data;
    },

    // Actualizar registro
    async actualizar(mascotaId, registroId, datos) {
        const response = await api.put(`/api/registros/${mascotaId}/${registroId}`, datos);
        return response.data;
    },

    // Eliminar registro
    async eliminar(mascotaId, registroId) {
        const response = await api.delete(`/api/registros/${mascotaId}/${registroId}`);
        return response.data;
    },

    // Obtener pesos de una mascota
    async obtenerPesos(mascotaId) {
        const response = await api.get(`/api/registros/${mascotaId}/pesos`);
        return response.data;
    }
};

export default registroService;
