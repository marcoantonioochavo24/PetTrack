// Servicio de mascotas
import api from './api';

const mascotaService = {
    // Obtener todas las mascotas del usuario
    async obtenerTodas() {
        const response = await api.get('/api/mascotas');
        return response.data;
    },

    // Crear nueva mascota
    async crear(datos) {
        // Axios detecta FormData y pone el content-type correcto
        const response = await api.post('/api/mascotas', datos);
        return response.data;
    },

    // Obtener una mascota por ID
    async obtenerPorId(id) {
        const response = await api.get(`/api/mascotas/${id}`);
        return response.data;
    },

    // Actualizar mascota
    async actualizar(id, datos) {
        const response = await api.put(`/api/mascotas/${id}`, datos);
        return response.data;
    },

    // Eliminar mascota
    async eliminar(id) {
        const response = await api.delete(`/api/mascotas/${id}`);
        return response.data;
    }
};

export default mascotaService;
