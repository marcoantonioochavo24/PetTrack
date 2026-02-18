// Servicio de dashboard
import api from './api';

const dashboardService = {
    // Obtener resumen del dashboard
    async obtenerResumen() {
        const response = await api.get('/api/dashboard/resumen');
        return response.data;
    },

    // Obtener alertas
    async obtenerAlertas() {
        const response = await api.get('/api/dashboard/alertas');
        return response.data;
    }
};

export default dashboardService;
