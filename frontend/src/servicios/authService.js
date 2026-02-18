// Servicio de autenticación
import api from './api';

const authService = {
    // Registrar nuevo usuario
    async registro(nombre, email, password) {
        const response = await api.post('/api/auth/registro', { nombre, email, password });
        return response.data;
    },

    // Iniciar sesión
    async login(email, password) {
        const response = await api.post('/api/auth/login', { email, password });
        return response.data;
    },

    // Obtener perfil del usuario
    async obtenerPerfil() {
        const response = await api.get('/api/auth/perfil');
        return response.data;
    },

    // Actualizar perfil
    async actualizarPerfil(datos) {
        const response = await api.put('/api/auth/perfil', datos);
        return response.data;
    },

    // Cerrar sesión
    logout() {
        localStorage.removeItem('token');
        localStorage.removeItem('usuario');
    }
};

export default authService;
