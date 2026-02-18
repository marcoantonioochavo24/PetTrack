// Utilidades de validación
export const validaciones = {
    // Validar email
    email: (email) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },

    // Validar contraseña
    password: (password) => {
        return password.length >= 8;
    },

    // Calcular fuerza de contraseña
    fuerzaPassword: (password) => {
        let fuerza = 0;

        if (password.length >= 8) fuerza++;
        if (password.length >= 12) fuerza++;
        if (/[a-z]/.test(password)) fuerza++;
        if (/[A-Z]/.test(password)) fuerza++;
        if (/[0-9]/.test(password)) fuerza++;
        if (/[^a-zA-Z0-9]/.test(password)) fuerza++;

        if (fuerza <= 2) return 'debil';
        if (fuerza <= 4) return 'media';
        return 'fuerte';
    },

    // Validar campo requerido
    requerido: (valor) => {
        return valor && valor.trim() !== '';
    }
};
