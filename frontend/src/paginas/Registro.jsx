import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contextos/AuthContext';
import { useToast } from '../contextos/useToast';
import Input from '../componentes/comunes/Input';
import Boton from '../componentes/comunes/Boton';
import { ToastContainer } from '../componentes/comunes/Toast';
import { validaciones } from '../utils/validaciones';
import styles from './Registro.module.css';

const Registro = () => {
    const navigate = useNavigate();
    const { registro } = useAuth();
    const { toasts, eliminarToast, error: mostrarError, exito: mostrarExito } = useToast();
    const [formulario, setFormulario] = useState({ nombre: '', email: '', password: '', confirmarPassword: '' });
    const [errores, setErrores] = useState({});
    const [cargando, setCargando] = useState(false);

    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setFormulario(prev => ({ ...prev, [name]: value }));
        if (errores[name]) setErrores(prev => ({ ...prev, [name]: '' }));
    };

    const validarFormulario = () => {
        const nuevosErrores = {};
        if (!formulario.nombre) nuevosErrores.nombre = 'El nombre es obligatorio';
        if (!formulario.email) nuevosErrores.email = 'El email es obligatorio';
        else if (!validaciones.email(formulario.email)) nuevosErrores.email = 'Email no válido';
        if (!formulario.password) nuevosErrores.password = 'La contraseña es obligatoria';
        else if (formulario.password.length < 6) nuevosErrores.password = 'Mínimo 6 caracteres';
        if (formulario.password !== formulario.confirmarPassword) nuevosErrores.confirmarPassword = 'Las contraseñas no coinciden';
        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const manejarSubmit = async (e) => {
        e.preventDefault();
        if (!validarFormulario()) return;
        setCargando(true);
        const resultado = await registro(formulario.nombre, formulario.email, formulario.password);
        setCargando(false);
        if (resultado.exito) {
            mostrarExito('¡Cuenta creada exitosamente!');
            setTimeout(() => navigate('/inicio'), 400);
        } else {
            mostrarError(resultado.error);
        }
    };

    const LogoSvg = () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5" />
            <path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
            <path d="M8 14v.5M16 14v.5" />
            <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />
            <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444c0-1.061-.162-2.2-.493-3.309m-9.243-6.082A8.801 8.801 0 0 1 12 5c.78 0 1.5.108 2.161.306" />
        </svg>
    );

    return (
        <div className={styles.contenedor}>
            <ToastContainer toasts={toasts} removeToast={eliminarToast} />

            <div className={styles.panelVisual}>
                <div className={styles.panelContenido}>
                    <div className={styles.panelLogo}>
                        <LogoSvg />
                        <span className={styles.panelLogoTexto}>PetTrack</span>
                    </div>
                    <h1 className={styles.panelTitulo}>Únete a la comunidad PetTrack</h1>
                    <p className={styles.panelDescripcion}>
                        Crea tu cuenta gratuita y empieza a gestionar de manera inteligente
                        la salud y bienestar de tus mascotas.
                    </p>
                </div>
            </div>

            <div className={styles.panelFormulario}>
                <div className={styles.formularioWrapper}>
                    <div className={styles.logoMobile}>
                        <LogoSvg />
                        <span className={styles.logoMobileTexto}>PetTrack</span>
                    </div>
                    <div className={styles.encabezado}>
                        <h2 className={styles.titulo}>Crear cuenta</h2>
                        <p className={styles.subtitulo}>Completa tus datos para registrarte</p>
                    </div>

                    <form onSubmit={manejarSubmit} className={styles.formulario}>
                        <Input label="Nombre completo" tipo="text" nombre="nombre" valor={formulario.nombre} onChange={manejarCambio} error={errores.nombre} requerido />
                        <Input label="Email" tipo="email" nombre="email" valor={formulario.email} onChange={manejarCambio} error={errores.email} requerido />
                        <Input label="Contraseña" tipo="password" nombre="password" valor={formulario.password} onChange={manejarCambio} error={errores.password} requerido mostrarFuerza />
                        <Input label="Confirmar contraseña" tipo="password" nombre="confirmarPassword" valor={formulario.confirmarPassword} onChange={manejarCambio} error={errores.confirmarPassword} requerido />
                        <Boton tipo="submit" variante="primario" cargando={cargando} className={styles.botonSubmit}>Crear Cuenta</Boton>
                    </form>

                    <div className={styles.divisor}>
                        <span className={styles.divisorTexto}>o</span>
                    </div>

                    <div className={styles.footer}>
                        <p className={styles.textoFooter}>
                            ¿Ya tienes cuenta? <Link to="/login" className={styles.enlace}>Inicia sesión</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Registro;
