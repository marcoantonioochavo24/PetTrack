// Utilidades de formateo
export const formatters = {
    fecha: (fecha) => {
        if (!fecha) return '';
        const date = new Date(fecha);
        return date.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
    },
    fechaCorta: (fecha) => {
        if (!fecha) return '';
        const date = new Date(fecha);
        return date.toLocaleDateString('es-ES');
    },
    moneda: (cantidad) => {
        if (!cantidad) return '0 €';
        return new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(cantidad);
    },
    capitalizar: (texto) => {
        if (!texto) return '';
        return texto.charAt(0).toUpperCase() + texto.slice(1).toLowerCase();
    },
    tipoRegistro: (tipo) => {
        const tipos = { vacuna: 'Vacuna', visita: 'Visita', peso: 'Peso', tratamiento: 'Tratamiento', nota: 'Nota' };
        return tipos[tipo] || tipo;
    }
};

// Named exports para usar directamente
export const formatearFecha = formatters.fecha;
export const formatearFechaCorta = formatters.fechaCorta;
export const formatearMoneda = formatters.moneda;
export const capitalizar = formatters.capitalizar;
export const formatearTipoRegistro = formatters.tipoRegistro;
