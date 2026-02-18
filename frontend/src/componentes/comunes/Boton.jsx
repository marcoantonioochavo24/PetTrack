// Componente de Botón Reutilizable
import React from 'react';
import styles from './Boton.module.css';

const Boton = ({
    children,
    variante = 'primario',
    tipo = 'button',
    cargando = false,
    deshabilitado = false,
    onClick,
    className = '',
    ...props
}) => {
    const claseBoton = `${styles.boton} ${styles[variante]} ${className}`;

    return (
        <button
            type={tipo}
            className={claseBoton}
            onClick={onClick}
            disabled={deshabilitado || cargando}
            {...props}
        >
            {cargando ? (
                <span className={styles.spinner}></span>
            ) : (
                children
            )}
        </button>
    );
};

export default Boton;
