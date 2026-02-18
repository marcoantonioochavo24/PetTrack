import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contextos/AuthContext';
import mascotaService from '../servicios/mascotaService';
import dashboardService from '../servicios/dashboardService';
import styles from './Inicio.module.css';
import Modal from '../componentes/comunes/Modal';

const Inicio = () => {
    const navigate = useNavigate();
    const { usuario } = useAuth();
    const [mascotas, setMascotas] = useState([]);
    const [alertas, setAlertas] = useState([]);
    const [cargando, setCargando] = useState(true);

    const [modalAbierto, setModalAbierto] = useState(false);
    const [mascotaAEliminar, setMascotaAEliminar] = useState(null);
    const [eliminando, setEliminando] = useState(false);

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            setCargando(true);
            const [resMascotas, resAlertas] = await Promise.all([
                mascotaService.obtenerTodas(),
                dashboardService.obtenerAlertas().catch(() => ({ data: [] }))
            ]);
            const listaMascotas = resMascotas.mascotas || resMascotas || [];
            setMascotas(listaMascotas);
            setAlertas(resAlertas.alertas || resAlertas || []);
        } catch (err) {
            console.error('Error cargando:', err);
            setMascotas([]);
            setAlertas([]);
        } finally {
            setCargando(false);
        }
    };

    const abrirConfirmacionEliminar = (e, mascota) => {
        e.stopPropagation();
        setMascotaAEliminar(mascota);
        setModalAbierto(true);
    };

    const manejarEliminarMascota = async () => {
        if (!mascotaAEliminar) return;
        try {
            setEliminando(true);
            await mascotaService.eliminar(mascotaAEliminar.id);
            setMascotas(prev => prev.filter(m => m.id !== mascotaAEliminar.id));
            const resAlertas = await dashboardService.obtenerAlertas().catch(() => ({ data: [] }));
            setAlertas(resAlertas.alertas || resAlertas || []);
            setModalAbierto(false);
            setMascotaAEliminar(null);
        } catch (err) {
            console.error('Error al eliminar:', err);
        } finally {
            setEliminando(false);
        }
    };

    const calcularEdad = (fechaNac) => {
        if (!fechaNac) return '—';
        const hoy = new Date();
        const nac = new Date(fechaNac);
        let anios = hoy.getFullYear() - nac.getFullYear();
        let meses = hoy.getMonth() - nac.getMonth();
        if (meses < 0) { anios--; meses += 12; }
        if (anios > 0) return `${anios} ${anios === 1 ? 'año' : 'años'}`;
        return `${meses} ${meses === 1 ? 'mes' : 'meses'}`;
    };

    const obtenerEstadoVacuna = (mascota) => {
        const alerta = alertas.find(a => a.mascota_id === mascota.id);
        if (alerta) {
            const fechaProx = new Date(alerta.proxima_fecha);
            const hoy = new Date();
            const dias = Math.ceil((fechaProx - hoy) / (1000 * 60 * 60 * 24));
            if (dias < 0) return { e: 'vencida', t: 'Vacuna vencida' };
            if (dias <= 7) return { e: 'urgente', t: `Próxima en ${dias}d` };
            if (dias <= 30) return { e: 'pendiente', t: `Próxima en ${dias}d` };
        }
        return { e: 'alDia', t: 'Al día' };
    };

    const obtenerSaludo = () => {
        const hora = new Date().getHours();
        if (hora < 12) return 'Buenos días';
        if (hora < 20) return 'Buenas tardes';
        return 'Buenas noches';
    };

    const nombreUsuario = usuario?.nombre?.split(' ')[0] || 'Usuario';

    /* ---- SVG Icons ---- */
    const IconoPaw = () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5" />
            <path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
            <path d="M8 14v.5M16 14v.5" />
            <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />
            <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444c0-1.061-.162-2.2-.493-3.309" />
        </svg>
    );

    const IconoPerro = () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5" />
            <path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
            <path d="M8 14v.5M16 14v.5" />
            <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />
            <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444c0-1.061-.162-2.2-.493-3.309m-9.243-6.082A8.801 8.801 0 0 1 12 5c.78 0 1.5.108 2.161.306" />
        </svg>
    );

    const IconoGato = () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 5c.67 0 1 .5 1 1v2a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V5.5c0-.83.67-2 1.5-2h2c.83 0 1.5 1.17 1.5 1.5z" />
            <path d="M16 3c.67 0 1 .5 1 1v2a1 1 0 0 1-1 1h-4" />
            <path d="M3 10.42a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2.58a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4v-2.58z" />
            <path d="M8.5 12h.01M15.5 12h.01M12 14v1" />
        </svg>
    );

    const IconoOtro = () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" />
        </svg>
    );

    const obtenerIconoEspecie = (especie) => {
        const e = especie?.toLowerCase();
        if (e === 'perro') return <IconoPerro />;
        if (e === 'gato') return <IconoGato />;
        return <IconoOtro />;
    };

    /* ---- Loading state ---- */
    if (cargando) {
        return (
            <div className={styles.container}>
                <div className={styles.skeletonHeader}>
                    <div className={styles.skeletonTitle}></div>
                    <div className={styles.skeletonSubtitle}></div>
                </div>
                <div className={styles.statsGrid}>
                    {[1, 2, 3].map(i => (
                        <div key={i} className={styles.skeletonCard}></div>
                    ))}
                </div>
                <div className={styles.skeletonSection}></div>
                <div className={styles.grid}>
                    {[1, 2, 3].map(i => (
                        <div key={i} className={styles.skeletonPetCard}></div>
                    ))}
                </div>
            </div>
        );
    }

    const alertasActivas = alertas.filter(a => {
        const dias = Math.ceil((new Date(a.proxima_fecha) - new Date()) / (1000 * 60 * 60 * 24));
        return dias <= 30;
    });

    return (
        <div className={styles.container}>
            {/* Cabecera limpia, sin botón */}
            <header className={styles.header}>
                <div className={styles.headerLeft}>
                    <p className={styles.greetText}>{obtenerSaludo()},</p>
                    <h1 className={styles.userName}>{nombreUsuario}</h1>
                    <p className={styles.headerSub}>
                        {mascotas.length === 0
                            ? 'Registra a tu primer compañero para comenzar'
                            : `Cuidando de ${mascotas.length} ${mascotas.length === 1 ? 'compañero' : 'compañeros'}`
                        }
                    </p>
                </div>
            </header>

            {/* Estadísticas Premium con SVG */}
            <div className={styles.statsGrid}>
                <div className={`${styles.statCard} ${styles.statPets}`}>
                    <div className={styles.statIconWrap}>
                        <IconoPaw />
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statValue}>{mascotas.length}</span>
                        <span className={styles.statLabel}>Mascotas</span>
                    </div>
                    <div className={styles.statGlow}></div>
                </div>

                <div className={`${styles.statCard} ${styles.statAlerts}`}>
                    <div className={styles.statIconWrap}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statValue}>{alertasActivas.length}</span>
                        <span className={styles.statLabel}>Alertas</span>
                    </div>
                    {alertasActivas.length > 0 && <div className={styles.statPulse}></div>}
                    <div className={styles.statGlow}></div>
                </div>

                <div className={`${styles.statCard} ${styles.statDate}`}>
                    <div className={styles.statIconWrap}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                            <line x1="16" y1="2" x2="16" y2="6" />
                            <line x1="8" y1="2" x2="8" y2="6" />
                            <line x1="3" y1="10" x2="21" y2="10" />
                        </svg>
                    </div>
                    <div className={styles.statContent}>
                        <span className={styles.statValue}>
                            {new Date().toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })}
                        </span>
                        <span className={styles.statLabel}>Hoy</span>
                    </div>
                    <div className={styles.statGlow}></div>
                </div>
            </div>

            {/* Alertas activas banner */}
            {alertasActivas.length > 0 && (
                <div className={styles.alertBanner}>
                    <div className={styles.alertBannerIcon}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                    </div>
                    <div className={styles.alertBannerContent}>
                        <strong>
                            {alertasActivas.length === 1
                                ? 'Tienes 1 vacuna próxima'
                                : `Tienes ${alertasActivas.length} vacunas próximas`}
                        </strong>
                        <span>
                            {alertasActivas[0]?.mascota_nombre
                                ? `${alertasActivas[0].titulo || 'Vacuna'} de ${alertasActivas[0].mascota_nombre}`
                                : 'Revisa el calendario de vacunación'
                            }
                        </span>
                    </div>
                    <button className={styles.alertBannerBtn} onClick={() => {
                        if (alertasActivas[0]?.mascota_id) {
                            navigate(`/mascota/${alertasActivas[0].mascota_id}`);
                        }
                    }}>
                        Ver detalles
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                    </button>
                </div>
            )}

            {/* Listado de Mascotas */}
            <section className={styles.mainSection}>
                <div className={styles.sectionHeader}>
                    <div>
                        <h2>Mis Compañeros</h2>
                        <div className={styles.divider}></div>
                    </div>
                    {mascotas.length > 0 && (
                        <span className={styles.petCount}>{mascotas.length} {mascotas.length === 1 ? 'mascota' : 'mascotas'}</span>
                    )}
                </div>

                {mascotas.length === 0 ? (
                    <div className={styles.emptyState}>
                        <div className={styles.emptyIllustration}>
                            <div className={styles.emptyCircle}>
                                <div className={styles.emptyPaw}>
                                    <svg viewBox="0 0 512 512" fill="currentColor">
                                        <path d="M226.5 92.9c14.3 42.9-.3 86.2-32.6 96.8s-70.1-15.6-84.4-58.5.3-86.2 32.6-96.8 70.1 15.6 84.4 58.5zM100.4 198.6c18.9 32.4 14.3 70.1-10.2 84.1s-59.7-.9-78.5-33.3S-2.7 179.3 21.8 165.3s59.7.9 78.6 33.3zM69.2 401.2C121.6 259.9 214.7 224 256 224s134.4 35.9 186.8 177.2c3.6 9.7 5.2 20.1 5.2 30.5v1.6c0 25.8-20.9 46.7-46.7 46.7-11.5 0-22.9-1.4-34-4.2l-88-22c-15.3-3.8-31.3-3.8-46.6 0l-88 22c-11.1 2.8-22.5 4.2-34 4.2-25.8 0-46.7-20.9-46.7-46.7v-1.6c0-10.4 1.6-20.8 5.2-30.5zM390.2 165.3c24.5 14 29.1 51.7 10.2 84.1s-54 47.3-78.5 33.3-29.1-51.7-10.2-84.1 54-47.3 78.5-33.3zM286.5 92.9c14.3-42.9 51.7-72.5 84.4-58.5s46.9 53.9 32.6 96.8-51.7 72.5-84.4 58.5-46.9-53.9-32.6-96.8z" />
                                    </svg>
                                </div>
                            </div>
                            {/* Orbiting SVG icons */}
                            <div className={styles.emptyOrbit}>
                                <span className={styles.orbitDot} style={{ top: 0, left: '50%', transform: 'translateX(-50%)' }}>
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2"><path d="M10 2l3 3-5 5-3-3zM2 13l3 3 5-5-3-3zM15 7l2 2M12 4l2 2" /></svg>
                                </span>
                                <span className={styles.orbitDot} style={{ bottom: '15%', right: 0 }}>
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#f43f5e" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
                                </span>
                                <span className={styles.orbitDot} style={{ bottom: '15%', left: 0 }}>
                                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                                </span>
                            </div>
                        </div>
                        <h3 className={styles.emptyTitle}>Tu historia comienza aquí</h3>
                        <p className={styles.emptyText}>
                            Registra a tu primer compañero y lleva un control profesional de su vida: vacunas, peso, visitas y mucho más.
                        </p>
                        <button className={styles.emptyBtn} onClick={() => navigate('/nueva-mascota')}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                            Registrar mi primera mascota
                        </button>
                        <div className={styles.emptyFeatures}>
                            <div className={styles.emptyFeature}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M10 2l3 3-5 5-3-3zM2 13l3 3 5-5-3-3zM15 7l2 2M12 4l2 2" />
                                    </svg>
                                </div>
                                <p>Control de vacunas</p>
                            </div>
                            <div className={styles.emptyFeature}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 3v18M3 12h18" />
                                        <circle cx="12" cy="12" r="9" />
                                    </svg>
                                </div>
                                <p>Seguimiento de peso</p>
                            </div>
                            <div className={styles.emptyFeature}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                                        <polyline points="9 22 9 12 15 12 15 22" />
                                    </svg>
                                </div>
                                <p>Historial veterinario</p>
                            </div>
                            <div className={styles.emptyFeature}>
                                <div className={styles.featureIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                                    </svg>
                                </div>
                                <p>Alertas inteligentes</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className={styles.grid}>
                        {mascotas.map((mascota, index) => {
                            const status = obtenerEstadoVacuna(mascota);
                            const foto = mascota.foto_url || mascota.fotoUrl;

                            return (
                                <div
                                    key={mascota.id}
                                    className={styles.card}
                                    onClick={() => navigate(`/mascota/${mascota.id}`)}
                                    style={{ '--i': index }}
                                >
                                    <button
                                        className={styles.deleteAction}
                                        onClick={(e) => abrirConfirmacionEliminar(e, mascota)}
                                        title="Eliminar mascota"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                                            <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
                                        </svg>
                                    </button>

                                    <div className={styles.cardTop}>
                                        <div className={styles.mascotaAvatar}>
                                            {foto ? (
                                                <img
                                                    src={foto}
                                                    alt={mascota.nombre}
                                                    className={styles.avatarImg}
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                        if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                                                    }}
                                                />
                                            ) : null}
                                            <div className={styles.avatarFallback} style={{ display: foto ? 'none' : 'flex' }}>
                                                {obtenerIconoEspecie(mascota.especie)}
                                            </div>
                                        </div>
                                        <div className={styles.mascotaBasics}>
                                            <h3>{mascota.nombre}</h3>
                                            <p>{mascota.raza || mascota.especie}</p>
                                        </div>
                                    </div>

                                    <div className={styles.cardInfo}>
                                        <div className={styles.infoPill}>
                                            <span className={styles.infoLabel}>Edad</span>
                                            <span className={styles.infoVal}>{calcularEdad(mascota.fecha_nacimiento)}</span>
                                        </div>
                                        <div className={styles.infoPill}>
                                            <span className={styles.infoLabel}>Sexo</span>
                                            <span className={styles.infoVal}>
                                                {mascota.sexo === 'macho' ? 'Macho' : mascota.sexo === 'hembra' ? 'Hembra' : '—'}
                                            </span>
                                        </div>
                                        <div className={styles.infoPill}>
                                            <span className={styles.infoLabel}>Color</span>
                                            <span className={styles.infoVal}>{mascota.color || '—'}</span>
                                        </div>
                                    </div>

                                    <div className={`${styles.cardStatus} ${styles[status.e]}`}>
                                        <div className={styles.statusInner}>
                                            <div className={styles.statusDot}></div>
                                            <span>{status.t}</span>
                                        </div>
                                        <div className={styles.cardArrow}>
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M5 12h14m-7-7 7 7-7 7" /></svg>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Card para añadir nueva */}
                        <div className={styles.addCard} onClick={() => navigate('/nueva-mascota')}>
                            <div className={styles.addCardInner}>
                                <div className={styles.addCardIcon}>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                </div>
                                <span>Añadir mascota</span>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            {/* Modal de Eliminación */}
            <Modal
                isOpen={modalAbierto}
                onClose={() => !eliminando && setModalAbierto(false)}
                titulo="Confirmar Eliminación"
                tamano="small"
                footer={
                    <div className={styles.modalActions}>
                        <button className={styles.modalBtnCancel} onClick={() => setModalAbierto(false)} disabled={eliminando}>
                            Cancelar
                        </button>
                        <button className={styles.modalBtnDelete} onClick={manejarEliminarMascota} disabled={eliminando}>
                            {eliminando ? 'Eliminando...' : 'Eliminar permanentemente'}
                        </button>
                    </div>
                }
            >
                <div className={styles.modalBody}>
                    <p>¿Estás seguro de que deseas eliminar a <strong>{mascotaAEliminar?.nombre}</strong>?</p>
                    <p className={styles.modalWarning}>Esta acción es irreversible y se perderán todos los datos históricos.</p>
                </div>
            </Modal>
        </div>
    );
};

export default Inicio;
