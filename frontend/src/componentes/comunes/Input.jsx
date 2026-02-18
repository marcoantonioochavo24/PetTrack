// Componente de Input Reutilizable
import React, { useState } from 'react';
import styles from './Input.module.css';
import { validaciones } from '../../utils/validaciones';

const Input = ({
    label,
    tipo = 'text',
    nombre,
    valor,
    onChange,
    error,
    placeholder,
    requerido = false,
    mostrarFuerzaPassword = false,
    className = '',
    ...props
}) => {
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [enfocado, setEnfocado] = useState(false);

    const tipoInput = tipo === 'password' && mostrarPassword ? 'text' : tipo;
    const fuerza = mostrarFuerzaPassword && tipo === 'password' ? validaciones.fuerzaPassword(valor) : null;

    return (
        <div className={`${styles.contenedor} ${className}`}>
            <div className={styles.inputWrapper}>
                <input
                    type={tipoInput}
                    id={nombre}
                    name={nombre}
                    value={valor}
                    onChange={onChange}
                    placeholder=" "
                    className={`${styles.input} ${error ? styles.error : ''} ${enfocado || valor ? styles.filled : ''}`}
                    onFocus={() => setEnfocado(true)}
                    onBlur={() => setEnfocado(false)}
                    required={requerido}
                    {...props}
                />
                <label htmlFor={nombre} className={styles.label}>
                    {label} {requerido && <span className={styles.requerido}>*</span>}
                </label>

                {/* Botón de mostrar/ocultar contraseña */}
                {tipo === 'password' && (
                    <button
                        type="button"
                        className={styles.togglePassword}
                        onClick={() => setMostrarPassword(!mostrarPassword)}
                        tabIndex={-1}
                    >
                        {mostrarPassword ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                <line x1="1" y1="1" x2="23" y2="23" />
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                <circle cx="12" cy="12" r="3" />
                            </svg>
                        )}
                    </button>
                )}
            </div>

            {/* Indicador de fuerza de contraseña */}
            {mostrarFuerzaPassword && tipo === 'password' && valor && (
                <div className={styles.fuerzaPassword}>
                    <div className={styles.barraFuerza}>
                        <div className={`${styles.barraProgreso} ${styles[fuerza]}`}></div>
                    </div>
                    <span className={styles.textoFuerza}>
                        Contraseña {fuerza === 'debil' ? 'débil' : fuerza}
                    </span>
                </div>
            )}

            {/* Mensaje de error */}
            {error && <span className={styles.mensajeError}>{error}</span>}
        </div>
    );
};

export default Input;
