import React, { useState, useEffect } from 'react';
import { useAuth } from '../contextos/AuthContext';
import { useToast } from '../contextos/useToast';
import authService from '../servicios/authService';
import mascotaService from '../servicios/mascotaService';
import Boton from '../componentes/comunes/Boton';
import { ToastContainer } from '../componentes/comunes/Toast';
import { formatearFechaCorta } from '../utils/formatters';
import styles from './Perfil.module.css';

const Perfil = () => {
    const { usuario, actualizarUsuario } = useAuth();
    const { toasts, eliminarToast, error: mostrarError, exito: mostrarExito } = useToast();
    const [editando, setEditando] = useState(false);
    const [cargando, setCargando] = useState(false);
    const [totalMascotas, setTotalMascotas] = useState(0);
    const [formulario, setFormulario] = useState({
        nombre: '',
        email: '',
        avatar_url: ''
    });

    useEffect(() => {
        if (usuario) {
            setFormulario({
                nombre: usuario.nombre || '',
                email: usuario.email || '',
                avatar_url: usuario.avatar_url || ''
            });
        }
        cargarMascotas();
    }, [usuario]);

    const cargarMascotas = async () => {
        try {
            const res = await mascotaService.obtenerTodas();
            const lista = res.data.mascotas || res.data || [];
            setTotalMascotas(lista.length);
        } catch {
            setTotalMascotas(0);
        }
    };

    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setFormulario(prev => ({ ...prev, [name]: value }));
    };

    const guardarCambios = async () => {
        if (!formulario.nombre.trim()) {
            mostrarError('El nombre es obligatorio');
            return;
        }
        setCargando(true);
        try {
            await authService.actualizarPerfil(formulario);
            if (actualizarUsuario) {
                actualizarUsuario({ ...usuario, ...formulario });
            }
            mostrarExito('Perfil actualizado correctamente');
            setEditando(false);
        } catch (err) {
            mostrarError(err.response?.data?.error || 'Error al actualizar el perfil');
        } finally {
            setCargando(false);
        }
    };

    const cancelarEdicion = () => {
        setFormulario({
            nombre: usuario?.nombre || '',
            email: usuario?.email || '',
            avatar_url: usuario?.avatar_url || ''
        });
        setEditando(false);
    };

    const fechaRegistro = usuario?.creado_en
        ? new Date(usuario.creado_en).toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' })
        : new Date().toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className={styles.pagina}>
            <ToastContainer toasts={toasts} removeToast={eliminarToast} />

            {/* Header */}
            <div className={styles.perfilHeader}>
                <div className={styles.perfilBanner}></div>
                <div className={styles.perfilAvatar}>
                    {usuario?.avatar_url ? (
                        <img src={usuario.avatar_url} alt={usuario?.nombre} className={styles.avatarImagen} />
                    ) : (
                        <div className={styles.avatarDefault}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                    )}
                </div>
                <div className={styles.perfilNombre}>
                    <h1>{usuario?.nombre || 'Usuario'}</h1>
                    <p>{usuario?.email}</p>
                </div>
                <div className={styles.perfilStats}>
                    <div className={styles.stat}>
                        <div className={styles.statValor}>{totalMascotas}</div>
                        <div className={styles.statLabel}>Mascotas</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statValor}>—</div>
                        <div className={styles.statLabel}>Registros</div>
                    </div>
                    <div className={styles.stat}>
                        <div className={styles.statValor}>{fechaRegistro.split(' de ')[0]}</div>
                        <div className={styles.statLabel}>Miembro desde</div>
                    </div>
                </div>
            </div>

            {/* Información Personal */}
            <div className={styles.seccion}>
                <div className={styles.seccionHeader}>
                    <h2 className={styles.seccionTitulo}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                        </svg>
                        Información Personal
                    </h2>
                    {!editando && (
                        <button className={styles.botonEditar} onClick={() => setEditando(true)}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                            Editar
                        </button>
                    )}
                </div>

                <div className={styles.seccionCuerpo}>
                    {editando ? (
                        <>
                            <div className={styles.campo}>
                                <label className={styles.campoLabel}>Nombre completo</label>
                                <input type="text" name="nombre" value={formulario.nombre} onChange={manejarCambio} className={styles.campoInput} />
                            </div>
                            <div className={styles.campo}>
                                <label className={styles.campoLabel}>Email</label>
                                <input type="email" name="email" value={formulario.email} onChange={manejarCambio} className={styles.campoInput} />
                            </div>
                            <div className={styles.campo}>
                                <label className={styles.campoLabel}>URL del Avatar</label>
                                <input type="url" name="avatar_url" value={formulario.avatar_url} onChange={manejarCambio} className={styles.campoInput} placeholder="https://ejemplo.com/avatar.jpg" />
                            </div>
                            <div className={styles.botonesEdicion}>
                                <Boton variante="secundario" onClick={cancelarEdicion}>Cancelar</Boton>
                                <Boton variante="primario" cargando={cargando} onClick={guardarCambios}>Guardar Cambios</Boton>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className={styles.campo}>
                                <div className={styles.campoLabel}>Nombre completo</div>
                                <div className={styles.campoValor}>{usuario?.nombre || '—'}</div>
                            </div>
                            <div className={styles.campo}>
                                <div className={styles.campoLabel}>Email</div>
                                <div className={styles.campoValor}>{usuario?.email || '—'}</div>
                            </div>
                            <div className={styles.campo}>
                                <div className={styles.campoLabel}>Avatar</div>
                                <div className={styles.campoValor}>{usuario?.avatar_url ? 'Configurado' : 'Sin configurar'}</div>
                            </div>
                            <div className={styles.campo}>
                                <div className={styles.campoLabel}>Miembro desde</div>
                                <div className={styles.campoValor}>{fechaRegistro}</div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Perfil;
