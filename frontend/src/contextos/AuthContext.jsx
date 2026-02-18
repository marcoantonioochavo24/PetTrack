// Contexto de Autenticación
import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../servicios/authService';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe usarse dentro de un AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [usuario, setUsuario] = useState(null);
    const [token, setToken] = useState(null);
    const [cargando, setCargando] = useState(true);

    // Verificar si hay sesión guardada al cargar
    useEffect(() => {
        const tokenGuardado = localStorage.getItem('token');
        const usuarioGuardado = localStorage.getItem('usuario');

        if (tokenGuardado && usuarioGuardado) {
            setToken(tokenGuardado);
            try {
                setUsuario(JSON.parse(usuarioGuardado));
            } catch {
                localStorage.removeItem('usuario');
            }
        }
        setCargando(false);
    }, []);

    // Función de login
    const login = async (email, password) => {
        try {
            const respuesta = await authService.login(email, password);
            setToken(respuesta.token);
            setUsuario(respuesta.usuario);
            localStorage.setItem('token', respuesta.token);
            localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
            return { exito: true };
        } catch (error) {
            return {
                exito: false,
                error: error.response?.data?.error || 'Error al iniciar sesión'
            };
        }
    };

    // Función de registro
    const registro = async (nombre, email, password) => {
        try {
            const respuesta = await authService.registro(nombre, email, password);
            setToken(respuesta.token);
            setUsuario(respuesta.usuario);
            localStorage.setItem('token', respuesta.token);
            localStorage.setItem('usuario', JSON.stringify(respuesta.usuario));
            return { exito: true };
        } catch (error) {
            return {
                exito: false,
                error: error.response?.data?.error || 'Error al registrarse'
            };
        }
    };

    // Actualizar datos de usuario
    const actualizarUsuario = (nuevosDatos) => {
        setUsuario(nuevosDatos);
        localStorage.setItem('usuario', JSON.stringify(nuevosDatos));
    };

    // Función de logout
    const logout = () => {
        authService.logout();
        setToken(null);
        setUsuario(null);
    };

    const valor = {
        usuario,
        token,
        cargando,
        estaAutenticado: !!token,
        login,
        registro,
        logout,
        actualizarUsuario
    };

    return (
        <AuthContext.Provider value={valor}>
            {children}
        </AuthContext.Provider>
    );
};
