import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useToast } from '../contextos/useToast';
import { ToastContainer } from '../componentes/comunes/Toast';
import mascotaService from '../servicios/mascotaService';
import registroService from '../servicios/registroService';
import ModalRegistro from '../componentes/Mascotas/ModalRegistro';
import ModalConfirmacion from '../componentes/comunes/ModalConfirmacion';
import { formatearFechaCorta } from '../utils/formatters';
import styles from './DetalleMascota.module.css';

const DetalleMascota = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { toasts, eliminarToast, error: mostrarError, exito: mostrarExito } = useToast();

    const [mascota, setMascota] = useState(null);
    const [registros, setRegistros] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [tabActivo, setTabActivo] = useState('historial');
    const [mostrarModalRegistro, setMostrarModalRegistro] = useState(false);
    const [mostrarModalEliminar, setMostrarModalEliminar] = useState(false);
    const [fotoError, setFotoError] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, [id]);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const [resMascota, resRegistros] = await Promise.all([
                mascotaService.obtenerPorId(id),
                registroService.obtenerPorMascota(id)
            ]);
            setMascota(resMascota.data || resMascota);
            const regsOrdenados = (resRegistros.data || resRegistros || []).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
            setRegistros(regsOrdenados);
        } catch (err) {
            mostrarError('Error al cargar la mascota');
            navigate('/inicio');
        } finally {
            setCargando(false);
        }
    };

    const recargarRegistros = async () => {
        try {
            const res = await registroService.obtenerPorMascota(id);
            const data = res.data || res;
            const regsOrdenados = (data || []).sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
            setRegistros(regsOrdenados);
        } catch (err) {
            console.error(err);
        }
    };

    const calcularEdad = (fechaNac) => {
        if (!fechaNac) return 'Edad desconocida';
        const hoy = new Date();
        const nac = new Date(fechaNac);
        let anios = hoy.getFullYear() - nac.getFullYear();
        let meses = hoy.getMonth() - nac.getMonth();
        if (meses < 0) { anios--; meses += 12; }
        if (anios > 0) return `${anios} año${anios !== 1 ? 's' : ''}`;
        return `${meses} mes${meses !== 1 ? 'es' : ''}`;
    };

    const confirmarEliminacion = async () => {
        try {
            await mascotaService.eliminar(id);
            mostrarExito('Mascota eliminada correctamente');
            setTimeout(() => navigate('/inicio'), 1500);
        } catch (err) {
            mostrarError('Error al eliminar la mascota');
            setMostrarModalEliminar(false);
        }
    };

    const eliminarRegistro = async (registroId) => {
        if (!window.confirm('¿Eliminar este registro?')) return;
        try {
            await registroService.eliminar(id, registroId);
            mostrarExito('Registro eliminado');
            recargarRegistros();
        } catch (err) {
            mostrarError('No se pudo eliminar el registro');
        }
    };

    const obtenerIconoEspecie = (especie) => {
        const e = especie?.toLowerCase();
        if (e === 'perro') return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5" />
                <path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
                <path d="M8 14v.5M16 14v.5" />
                <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />
                <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444c0-1.061-.162-2.2-.493-3.309m-9.243-6.082A8.801 8.801 0 0 1 12 5c.78 0 1.5.108 2.161.306" />
            </svg>
        );
        if (e === 'gato') return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5c.67 0 1 .5 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5.5c0-.83.67-2 1.5-2h2c.83 0 1.5 1.17 1.5 1.5z" />
                <path d="M16 3c.67 0 1 .5 1 1v2a1 1 0 0 1-1 1h-4" />
                <path d="M3 10.42a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.58a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2.58z" />
                <path d="M8.5 12h.01" />
                <path d="M15.5 12h.01" />
                <path d="M12 14v1" />
            </svg>
        );
        return (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>
        );
    };

    const formatearTipo = (tipo) => {
        switch (tipo) {
            case 'vacuna': return 'Vacunación';
            case 'peso': return 'Control de Peso';
            case 'visita': return 'Visita Veterinaria';
            default: return tipo.charAt(0).toUpperCase() + tipo.slice(1);
        }
    };

    const registrosFiltrados = registros.filter(r => {
        if (tabActivo === 'historial') return true;
        if (tabActivo === 'vacunas') return r.tipo === 'vacuna';
        if (tabActivo === 'peso') return r.tipo === 'peso';
        return true;
    });

    if (cargando) return <div className="cargando-app"><div className="spinner-app"></div></div>;
    if (!mascota) return null;

    const foto = mascota.foto_url || mascota.fotoUrl;

    return (
        <div className={styles.contenedor}>
            <ToastContainer toasts={toasts} removeToast={eliminarToast} />

            {mostrarModalRegistro && (
                <ModalRegistro
                    mascotaId={id}
                    alCerrar={() => setMostrarModalRegistro(false)}
                    alGuardar={recargarRegistros}
                />
            )}

            {mostrarModalEliminar && (
                <ModalConfirmacion
                    titulo={`¿Eliminar a ${mascota.nombre}?`}
                    mensaje="Esta acción no se puede deshacer. Perderás todos los registros, fotos y datos asociados."
                    tipo="peligro"
                    alConfirmar={confirmarEliminacion}
                    alCancelar={() => setMostrarModalEliminar(false)}
                />
            )}

            <div className={styles.pagina}>
                {/* Hero Section */}
                <div className={styles.headerHero}>
                    <div className={styles.cover}>
                        {foto && !fotoError ? (
                            <img src={foto} alt="cover" className={styles.coverImg} onError={() => setFotoError(true)} />
                        ) : (
                            <div className={styles.coverGradient}></div>
                        )}
                        <div className={styles.coverOverlay}></div>
                    </div>

                    <div className={styles.infoPrincipal}>
                        <div className={styles.perfilMascota}>
                            <div className={styles.wrapperFoto}>
                                {foto && !fotoError ? (
                                    <img
                                        src={foto}
                                        alt={mascota.nombre}
                                        className={styles.fotoMascota}
                                        onError={() => setFotoError(true)}
                                    />
                                ) : (
                                    <div className={styles.fotoDefault}>
                                        {obtenerIconoEspecie(mascota.especie)}
                                    </div>
                                )}
                            </div>
                            <div className={styles.datosBasicos}>
                                <h1 className={styles.nombreMascota}>{mascota.nombre}</h1>
                                <div className={styles.subdatos}>
                                    <span className={`${styles.badge} ${styles.especie}`}>
                                        {mascota.especie}
                                    </span>
                                    <span className={`${styles.badge} ${styles[mascota.sexo?.toLowerCase()] || styles.otro}`}>
                                        {mascota.sexo === 'macho' ? '♂ Macho' : '♀ Hembra'}
                                    </span>
                                    <span className={styles.edadText}>· {calcularEdad(mascota.fecha_nacimiento)}</span>
                                </div>
                            </div>
                        </div>

                        <div className={styles.acciones}>
                            <button className={`${styles.botonAccion} ${styles.nuevoRegistro}`} onClick={() => setMostrarModalRegistro(true)}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 5v14M5 12h14" /></svg>
                                Nuevo Registro
                            </button>
                            <button className={`${styles.botonAccion} ${styles.editar}`} onClick={() => navigate(`/mascota/${mascota.id}/editar`)}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
                                Editar
                            </button>
                            <button className={`${styles.botonAccion} ${styles.eliminar}`} onClick={() => setMostrarModalEliminar(true)}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Contenido Split */}
                <div className={styles.contenidoGrid}>
                    <div className={styles.detallesMascota}>
                        <h3 className={styles.tituloSeccion}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><line x1="12" y1="16" x2="12" y2="12" /><line x1="12" y1="8" x2="12.01" y2="8" /></svg>
                            Información
                        </h3>
                        <div className={styles.listadetalles}>
                            <div className={styles.itemDetalle}>
                                <span className={styles.labelDetalle}>Raza</span>
                                <span className={styles.valorDetalle}>{mascota.raza || '—'}</span>
                            </div>
                            <div className={styles.itemDetalle}>
                                <span className={styles.labelDetalle}>Color</span>
                                <span className={styles.valorDetalle}>{mascota.color || '—'}</span>
                            </div>
                            <div className={styles.itemDetalle}>
                                <span className={styles.labelDetalle}>Chip</span>
                                <span className={styles.valorDetalle}>{mascota.chip || '—'}</span>
                            </div>
                            <div className={styles.itemDetalle}>
                                <span className={styles.labelDetalle}>Estado</span>
                                <span className={styles.valorDetalle}>{mascota.esterilizado ? 'Esterilizado' : 'Sin esterilizar'}</span>
                            </div>
                            <div className={styles.itemDetalle}>
                                <span className={styles.labelDetalle}>Nacido el</span>
                                <span className={styles.valorDetalle}>{formatearFechaCorta(mascota.fecha_nacimiento)}</span>
                            </div>
                            {mascota.notas && (
                                <div className={styles.notasSeccion}>
                                    <span className={styles.labelDetalle}>Notas</span>
                                    <p className={styles.notasTexto}>{mascota.notas}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <div className={styles.tabsContainer}>
                        <div className={styles.tabs}>
                            <div className={`${styles.tab} ${tabActivo === 'historial' ? styles.activo : ''}`} onClick={() => setTabActivo('historial')}>Historial</div>
                            <div className={`${styles.tab} ${tabActivo === 'vacunas' ? styles.activo : ''}`} onClick={() => setTabActivo('vacunas')}>Vacunas</div>
                            <div className={`${styles.tab} ${tabActivo === 'peso' ? styles.activo : ''}`} onClick={() => setTabActivo('peso')}>Peso</div>
                        </div>

                        <div className={styles.tabContenido}>
                            {registrosFiltrados.length === 0 ? (
                                <div className={styles.vacio}>
                                    <div className={styles.vacioIcon}>
                                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
                                        </svg>
                                    </div>
                                    <p>No hay registros disponibles</p>
                                    <button className={styles.botonAccion + ' ' + styles.nuevoRegistro} style={{ margin: '1rem auto' }} onClick={() => setMostrarModalRegistro(true)}>
                                        Crear primer registro
                                    </button>
                                </div>
                            ) : (
                                <div className={styles.timeline}>
                                    {registrosFiltrados.map(reg => (
                                        <div key={reg.id} className={`${styles.timelineItem} ${styles[reg.tipo] || ''}`}>
                                            <div className={styles.timelinePunto}></div>
                                            <div className={styles.timelineCard}>
                                                <div className={styles.timelineHeader}>
                                                    <span className={styles.timelineTitulo}>{formatearTipo(reg.tipo)}</span>
                                                    <span className={styles.timelineFecha}>{formatearFechaCorta(reg.fecha)}</span>
                                                </div>
                                                <div className={styles.timelineNotas}>{reg.descripcion}</div>
                                                <div className={styles.timelineFooter}>
                                                    {reg.proxima_fecha && (
                                                        <span className={styles.proximaFecha}>
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                                                            Próxima: {formatearFechaCorta(reg.proxima_fecha)}
                                                        </span>
                                                    )}
                                                    <div className={styles.accionesRegistro}>
                                                        <button
                                                            className={`${styles.botonIcono} ${styles.rojo}`}
                                                            onClick={() => eliminarRegistro(reg.id)}
                                                            title="Eliminar registro"
                                                        >
                                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" /></svg>
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DetalleMascota;
