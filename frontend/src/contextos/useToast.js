// Hook personalizado para gestionar toasts
import { useState, useCallback } from 'react';

let toastId = 0;

export const useToast = () => {
    const [toasts, setToasts] = useState([]);

    const mostrarToast = useCallback((mensaje, tipo = 'exito') => {
        const id = toastId++;
        setToasts((prev) => [...prev, { id, mensaje, tipo }]);
    }, []);

    const eliminarToast = useCallback((id) => {
        setToasts((prev) => prev.filter((toast) => toast.id !== id));
    }, []);

    return {
        toasts,
        mostrarToast,
        eliminarToast,
        exito: (mensaje) => mostrarToast(mensaje, 'exito'),
        error: (mensaje) => mostrarToast(mensaje, 'error'),
        info: (mensaje) => mostrarToast(mensaje, 'info'),
        advertencia: (mensaje) => mostrarToast(mensaje, 'advertencia')
    };
};
