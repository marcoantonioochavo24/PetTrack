// Página de Dashboard
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../componentes/layout/Header';
import Sidebar from '../componentes/layout/Sidebar';
import { SkeletonCard } from '../componentes/comunes/Skeleton';
import mascotaService from '../servicios/mascotaService';
import dashboardService from '../servicios/dashboardService';
import { formatters } from '../utils/formatters';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const [mascotas, setMascotas] = useState([]);
    const [resumen, setResumen] = useState(null);
    const [alertas, setAlertas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [imageErrors, setImageErrors] = useState({});

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        try {
            const [mascotasData, resumenData, alertasData] = await Promise.all([
                mascotaService.obtenerTodas(),
                dashboardService.obtenerResumen(),
                dashboardService.obtenerAlertas()
            ]);

            setMascotas(mascotasData);
            setResumen(resumenData);
            setAlertas(alertasData);
        } catch (error) {
            console.error('Error al cargar datos:', error);
        } finally {
            setCargando(false);
        }
    };

    const calcularEdad = (fechaNacimiento) => {
        if (!fechaNacimiento) return 'Edad desconocida';
        const hoy = new Date();
        const nacimiento = new Date(fechaNacimiento);
        const años = hoy.getFullYear() - nacimiento.getFullYear();
        const meses = hoy.getMonth() - nacimiento.getMonth();

        if (años === 0) {
            return `${meses} ${meses === 1 ? 'mes' : 'meses'}`;
        } else if (meses < 0) {
            return `${años - 1} ${años - 1 === 1 ? 'año' : 'años'}`;
        }
        return `${años} ${años === 1 ? 'año' : 'años'}`;
    };

    return (
        <div className={styles.contenedor}>
            <Header />

            <div className={styles.layout}>
                <Sidebar />

                <main className={styles.contenidoPrincipal}>
                    <div className={styles.encabezado}>
                        <h1 className={styles.titulo}>Dashboard</h1>
                        <p className={styles.subtitulo}>Resumen de tus mascotas y su salud</p>
                    </div>

                    {/* Cards de resumen */}
                    {cargando ? (
                        <div className={styles.gridResumen}>
                            <SkeletonCard />
                            <SkeletonCard />
                            <SkeletonCard />
                        </div>
                    ) : (
                        <div className={styles.gridResumen}>
                            <div className={styles.cardResumen}>
                                <div className={styles.iconoResumen} style={{ backgroundColor: '#e0f2fe' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="2">
                                        <circle cx="12" cy="8" r="7" />
                                        <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
                                    </svg>
                                </div>
                                <div className={styles.infoResumen}>
                                    <p className={styles.labelResumen}>Total Mascotas</p>
                                    <p className={styles.valorResumen}>{resumen?.totalMascotas || 0}</p>
                                </div>
                            </div>

                            <div className={styles.cardResumen}>
                                <div className={styles.iconoResumen} style={{ backgroundColor: '#fef3c7' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                </div>
                                <div className={styles.infoResumen}>
                                    <p className={styles.labelResumen}>Próximas Vacunas</p>
                                    <p className={styles.valorResumen}>{resumen?.proximasVacunas || 0}</p>
                                </div>
                            </div>

                            <div className={styles.cardResumen}>
                                <div className={styles.iconoResumen} style={{ backgroundColor: '#d1fae5' }}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                        <polyline points="14 2 14 8 20 8" />
                                        <line x1="16" y1="13" x2="8" y2="13" />
                                        <line x1="16" y1="17" x2="8" y2="17" />
                                    </svg>
                                </div>
                                <div className={styles.infoResumen}>
                                    <p className={styles.labelResumen}>Último Registro</p>
                                    <p className={styles.valorResumen}>
                                        {resumen?.ultimoRegistro ? formatters.tipoRegistro(resumen.ultimoRegistro.tipo) : 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className={styles.contenidoGrid}>
                        {/* Grid de mascotas */}
                        <div className={styles.seccionMascotas}>
                            <div className={styles.encabezadoSeccion}>
                                <h2 className={styles.tituloSeccion}>Mis Mascotas</h2>
                                <button
                                    className={styles.botonNuevo}
                                    onClick={() => navigate('/nueva-mascota')}
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <line x1="12" y1="5" x2="12" y2="19" />
                                        <line x1="5" y1="12" x2="19" y2="12" />
                                    </svg>
                                    Nueva Mascota
                                </button>
                            </div>

                            {cargando ? (
                                <div className={styles.gridMascotas}>
                                    <SkeletonCard />
                                    <SkeletonCard />
                                    <SkeletonCard />
                                </div>
                            ) : mascotas.length === 0 ? (
                                <div className={styles.vacio}>
                                    <div className={styles.iconoVacio}>
                                        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                                            <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5" />
                                            <path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
                                            <path d="M8 14v.5M16 14v.5" />
                                            <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />
                                            <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444c0-1.061-.162-2.2-.493-3.309m-9.243-6.082A8.801 8.801 0 0 1 12 5c.78 0 1.5.108 2.161.306" />
                                        </svg>
                                    </div>
                                    <h3 className={styles.tituloVacio}>¡Bienvenido a PetTrack!</h3>
                                    <p className={styles.textoVacio}>Aún no tienes compañeros registrados. <br />Comienza añadiendo a tu primera mascota.</p>
                                    <button
                                        className={styles.botonVacio}
                                        onClick={() => navigate('/nueva-mascota')}
                                    >
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <line x1="12" y1="5" x2="12" y2="19" />
                                            <line x1="5" y1="12" x2="19" y2="12" />
                                        </svg>
                                        Agregar Mascota
                                    </button>
                                </div>
                            ) : (
                                <div className={styles.gridMascotas}>
                                    {mascotas.map((mascota) => (
                                        <div
                                            key={mascota.id}
                                            className={styles.cardMascota}
                                            onClick={() => navigate(`/mascotas/${mascota.id}`)}
                                        >
                                            <div className={styles.imagenMascota}>
                                                {mascota.foto_url && !imageErrors[mascota.id] ? (
                                                    <img
                                                        src={mascota.foto_url}
                                                        alt={mascota.nombre}
                                                        onError={() => {
                                                            setImageErrors(prev => ({ ...prev, [mascota.id]: true }));
                                                        }}
                                                    />
                                                ) : (
                                                    <div className={styles.placeholderImagen}>
                                                        <span className={styles.inicialesMascota}>
                                                            {mascota.nombre.substring(0, 2).toUpperCase()}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                            <div className={styles.infoMascota}>
                                                <div className={styles.cabeceraMascota}>
                                                    <h3 className={styles.nombreMascota}>{mascota.nombre}</h3>
                                                    <span className={`${styles.badge} ${styles[mascota.especie]}`}>
                                                        {formatters.capitalizar(mascota.especie)}
                                                    </span>
                                                </div>
                                                <div className={styles.detallesMascota}>
                                                    {mascota.raza && (
                                                        <span className={styles.datoMascota}>
                                                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
                                                            {mascota.raza}
                                                        </span>
                                                    )}
                                                    <span className={styles.datoMascota}>
                                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                                                        {calcularEdad(mascota.fecha_nacimiento)}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Panel de alertas */}
                        <div className={styles.panelAlertas}>
                            <h2 className={styles.tituloSeccion}>Alertas</h2>

                            {alertas.length === 0 ? (
                                <div className={styles.sinAlertas}>
                                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                    <p>No hay alertas pendientes</p>
                                </div>
                            ) : (
                                <div className={styles.listaAlertas}>
                                    {alertas.map((alerta) => (
                                        <div key={alerta.id} className={styles.alerta}>
                                            <div className={styles.iconoAlerta}>
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <circle cx="12" cy="12" r="10" />
                                                    <line x1="12" y1="8" x2="12" y2="12" />
                                                    <line x1="12" y1="16" x2="12.01" y2="16" />
                                                </svg>
                                            </div>
                                            <div className={styles.contenidoAlerta}>
                                                <p className={styles.tituloAlerta}>{alerta.titulo}</p>
                                                <p className={styles.mascotaAlerta}>{alerta.mascota}</p>
                                                <p className={styles.fechaAlerta}>
                                                    {alerta.diasRestantes === 0 ? 'Hoy' :
                                                        alerta.diasRestantes === 1 ? 'Mañana' :
                                                            `En ${alerta.diasRestantes} días`}
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Dashboard;
