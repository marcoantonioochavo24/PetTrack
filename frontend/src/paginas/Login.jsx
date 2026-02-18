import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contextos/AuthContext';
import { useToast } from '../contextos/useToast';
import Input from '../componentes/comunes/Input';
import Boton from '../componentes/comunes/Boton';
import { ToastContainer } from '../componentes/comunes/Toast';
import { validaciones } from '../utils/validaciones';
import styles from './Login.module.css';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { toasts, eliminarToast, error: mostrarError, exito: mostrarExito } = useToast();
    const [formulario, setFormulario] = useState({ email: '', password: '' });
    const [errores, setErrores] = useState({});
    const [cargando, setCargando] = useState(false);

    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setFormulario(prev => ({ ...prev, [name]: value }));
        if (errores[name]) setErrores(prev => ({ ...prev, [name]: '' }));
    };

    const validarFormulario = () => {
        const nuevosErrores = {};
        if (!formulario.email) nuevosErrores.email = 'El email es obligatorio';
        else if (!validaciones.email(formulario.email)) nuevosErrores.email = 'Email no válido';
        if (!formulario.password) nuevosErrores.password = 'La contraseña es obligatoria';
        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const manejarSubmit = async (e) => {
        e.preventDefault();
        if (!validarFormulario()) return;
        setCargando(true);
        const resultado = await login(formulario.email, formulario.password);
        setCargando(false);
        if (resultado.exito) {
            mostrarExito('¡Bienvenido de nuevo!');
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

    const CheckSvg = () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
        </svg>
    );

    return (
        <div className={styles.contenedor}>
            <ToastContainer toasts={toasts} removeToast={eliminarToast} />

            {/* Panel Visual */}
            <div className={styles.panelVisual}>
                <div className={styles.panelContenido}>
                    <div className={styles.panelLogo}>
                        <LogoSvg />
                        <span className={styles.panelLogoTexto}>PetTrack</span>
                    </div>
                    <h1 className={styles.panelTitulo}>El cuidado de tus mascotas, simplificado</h1>
                    <p className={styles.panelDescripcion}>
                        Organiza vacunas, registra visitas al veterinario y mantén un historial
                        completo de la salud de tus compañeros peludos.
                    </p>
                    <div className={styles.panelFeatures}>
                        <div className={styles.panelFeature}><CheckSvg /><span>Control de vacunas y citas</span></div>
                        <div className={styles.panelFeature}><CheckSvg /><span>Seguimiento de peso y salud</span></div>
                        <div className={styles.panelFeature}><CheckSvg /><span>Historial médico completo</span></div>
                        <div className={styles.panelFeature}><CheckSvg /><span>Alertas automáticas</span></div>
                    </div>
                </div>
            </div>

            {/* Panel Formulario */}
            <div className={styles.panelFormulario}>
                <div className={styles.formularioWrapper}>
                    <div className={styles.logoMobile}>
                        <LogoSvg />
                        <span className={styles.logoMobileTexto}>PetTrack</span>
                    </div>
                    <div className={styles.encabezado}>
                        <h2 className={styles.titulo}>Bienvenido de nuevo</h2>
                        <p className={styles.subtitulo}>Inicia sesión para acceder a tu cuenta</p>
                    </div>

                    <form onSubmit={manejarSubmit} className={styles.formulario}>
                        <Input label="Email" tipo="email" nombre="email" valor={formulario.email} onChange={manejarCambio} error={errores.email} requerido />
                        <Input label="Contraseña" tipo="password" nombre="password" valor={formulario.password} onChange={manejarCambio} error={errores.password} requerido />
                        <Boton tipo="submit" variante="primario" cargando={cargando} className={styles.botonSubmit}>Iniciar Sesión</Boton>
                    </form>

                    <div className={styles.divisor}>
                        <span className={styles.divisorTexto}>o</span>
                    </div>

                    <div className={styles.footer}>
                        <p className={styles.textoFooter}>
                            ¿No tienes cuenta? <Link to="/registro" className={styles.enlace}>Crear cuenta</Link>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
