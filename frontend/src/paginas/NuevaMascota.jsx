import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Input from '../componentes/comunes/Input';
import Boton from '../componentes/comunes/Boton';
import { useToast } from '../contextos/useToast';
import { ToastContainer } from '../componentes/comunes/Toast';
import mascotaService from '../servicios/mascotaService';
import styles from './NuevaMascota.module.css';

const NuevaMascota = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const esEdicion = !!id;
    const { toasts, eliminarToast, error: mostrarError, exito: mostrarExito } = useToast();

    // Estados
    const [pasoActual, setPasoActual] = useState(1);
    const [cargando, setCargando] = useState(false);
    const [cargandoDatos, setCargandoDatos] = useState(esEdicion);
    const [archivoFoto, setArchivoFoto] = useState(null);
    const [dragActive, setDragActive] = useState(false);
    const [errores, setErrores] = useState({});

    const [formulario, setFormulario] = useState({
        nombre: '',
        especie: '',
        raza: '',
        sexo: 'macho',
        fechaNacimiento: '',
        color: '',
        chip: '',
        esterilizado: false,
        fotoUrl: '',
        notas: ''
    });

    const fileInputRef = useRef(null);

    // Cargar datos si es edición
    useEffect(() => {
        if (esEdicion) {
            cargarDatosMascota();
        }
    }, [id]);

    const cargarDatosMascota = async () => {
        try {
            const respuesta = await mascotaService.obtenerPorId(id);
            const data = respuesta.data || respuesta;
            setFormulario({
                nombre: data.nombre || '',
                especie: data.especie || '',
                raza: data.raza || '',
                sexo: data.sexo || 'macho',
                fechaNacimiento: data.fecha_nacimiento ? data.fecha_nacimiento.split('T')[0] : '',
                color: data.color || '',
                chip: data.chip || '',
                esterilizado: !!data.esterilizado,
                fotoUrl: data.foto_url || data.fotoUrl || '',
                notas: data.notas || ''
            });
        } catch (error) {
            mostrarError('Error al cargar datos');
            navigate('/inicio');
        } finally {
            setCargandoDatos(false);
        }
    };

    // Iconos de especies (SVG inline mejorados)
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
            <path d="M8.5 12h.01" />
            <path d="M15.5 12h.01" />
            <path d="M12 14v1" />
        </svg>
    );

    const IconoOtro = () => (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2a5 5 0 0 1 5 5v1a4 4 0 0 1 4 4v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-8a4 4 0 0 1 4-4V7a5 5 0 0 1 5-5z" />
            <path d="M15 12a3 3 0 1 0-6 0" />
        </svg>
    );

    const especies = [
        { valor: 'perro', nombre: 'Perro', Icono: IconoPerro },
        { valor: 'gato', nombre: 'Gato', Icono: IconoGato },
        { valor: 'otro', nombre: 'Otro', Icono: IconoOtro }
    ];

    // Manejadores de cambios
    const manejarCambio = (e) => {
        const { name, value, type, checked } = e.target;
        setFormulario(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        if (errores[name]) setErrores(prev => ({ ...prev, [name]: '' }));
    };

    const manejarArchivo = (e) => {
        const file = e.target.files[0];
        procesarArchivo(file);
    };

    const procesarArchivo = (file) => {
        if (file) {
            if (file.size > 5 * 1024 * 1024) { // 5MB limit
                mostrarError('La imagen no puede pesar más de 5MB');
                return;
            }
            if (!file.type.startsWith('image/')) {
                mostrarError('Debes subir un archivo de imagen válido');
                return;
            }

            setArchivoFoto(file);
            setFormulario(prev => ({ ...prev, fotoUrl: URL.createObjectURL(file) }));
        }
    };

    // Drag and Drop handlers
    const handleDrag = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === 'dragenter' || e.type === 'dragover') {
            setDragActive(true);
        } else if (e.type === 'dragleave') {
            setDragActive(false);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            procesarArchivo(e.dataTransfer.files[0]);
        }
    };

    const seleccionarEspecie = (especie) => {
        setFormulario(prev => ({ ...prev, especie }));
        if (errores.especie) setErrores(prev => ({ ...prev, especie: '' }));
    };

    // Validaciones y Navegación
    const validarPaso = (paso) => {
        const nuevosErrores = {};
        if (paso === 1) {
            if (!formulario.nombre.trim()) nuevosErrores.nombre = 'El nombre es obligatorio';
            if (!formulario.especie) nuevosErrores.especie = 'Debes seleccionar una especie';
        }
        // Paso 2 y 3 no tienen campos estrictamente obligatorios, pero podríamos añadir

        setErrores(nuevosErrores);
        return Object.keys(nuevosErrores).length === 0;
    };

    const siguientePaso = (e) => {
        if (e) e.preventDefault();
        if (validarPaso(pasoActual)) {
            if (pasoActual < 3) {
                setPasoActual(prev => prev + 1);
            }
        } else {
            // Shake effect or visuals could correspond here
            mostrarError('Por favor completa los campos requeridos');
        }
    };

    const pasoAnterior = (e) => {
        if (e) e.preventDefault();
        if (pasoActual > 1) {
            setPasoActual(prev => prev - 1);
        }
    };

    // Manejo de envío final
    const manejarSubmit = async (e) => {
        e.preventDefault();

        // DEFENSA EXTRA: Si por alguna razón este evento se dispara antes del paso 3,
        // lo redirigimos a la lógica de "Siguiente".
        if (pasoActual < 3) {
            return siguientePaso(e);
        }

        if (!validarPaso(pasoActual)) return;

        setCargando(true);
        try {
            const formData = new FormData();

            // Añadimos campos al formData
            Object.keys(formulario).forEach(key => {
                if (key !== 'fotoUrl') {
                    formData.append(key, formulario[key]);
                }
            });

            // Añadimos archivo si existe
            if (archivoFoto) {
                formData.append('foto', archivoFoto);
            }

            if (esEdicion) await mascotaService.actualizar(id, formData);
            else await mascotaService.crear(formData);

            mostrarExito(esEdicion ? '¡Mascota actualizada!' : '¡Mascota creada con éxito!');
            setTimeout(() => navigate(esEdicion ? `/mascota/${id}` : '/inicio'), 1500);
        } catch (error) {
            console.error(error);
            mostrarError('Ocurrió un error al guardar. Inténtalo de nuevo.');
        } finally {
            setCargando(false);
        }
    };

    // Renderizado de Pasos
    const renderPaso = () => {
        switch (pasoActual) {
            case 1:
                return (
                    <div className={styles.pasoContainer}>
                        <div className={styles.grupoFormulario}>
                            <Input
                                label="Nombre de tu mascota"
                                nombre="nombre"
                                valor={formulario.nombre}
                                onChange={manejarCambio}
                                error={errores.nombre}
                                requerido
                                placeholder="Ej: Bruno, Luna..."
                            />
                        </div>
                        <div className={styles.campoEspecie}>
                            <label className={styles.labelEspecie}>¿Qué especie es? <span className={styles.asterisco}>*</span></label>
                            <div className={styles.gridEspecies}>
                                {especies.map(({ valor, nombre, Icono }) => (
                                    <div
                                        key={valor}
                                        className={`${styles.botonEspecie} ${formulario.especie === valor ? styles.especieActiva : ''}`}
                                        onClick={() => seleccionarEspecie(valor)}
                                    >
                                        <div className={styles.iconoEspecie}><Icono /></div>
                                        <span className={styles.nombreEspecie}>{nombre}</span>
                                    </div>
                                ))}
                            </div>
                            {errores.especie && <span style={{ color: '#ef4444', fontSize: '0.875rem' }}>{errores.especie}</span>}
                        </div>
                        <div className={styles.grupoFormulario}>
                            <Input label="Raza (Opcional)" nombre="raza" valor={formulario.raza} onChange={manejarCambio} placeholder="Ej: Mestizo, Persa..." />
                        </div>
                        <div className={styles.campoRadio}>
                            <label className={styles.labelRadio}>Sexo</label>
                            <div className={styles.opcionesRadio}>
                                <label className={`${styles.opcionRadio} ${formulario.sexo === 'macho' ? styles.radioActivo : ''}`}>
                                    <input type="radio" name="sexo" value="macho" checked={formulario.sexo === 'macho'} onChange={manejarCambio} />
                                    <span>♂ Macho</span>
                                </label>
                                <label className={`${styles.opcionRadio} ${formulario.sexo === 'hembra' ? styles.radioActivo : ''}`}>
                                    <input type="radio" name="sexo" value="hembra" checked={formulario.sexo === 'hembra'} onChange={manejarCambio} />
                                    <span>♀ Hembra</span>
                                </label>
                            </div>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className={styles.pasoContainer}>
                        <div className={styles.grupoFormulario}>
                            <Input label="Fecha de nacimiento (Aprox.)" tipo="date" nombre="fechaNacimiento" valor={formulario.fechaNacimiento} onChange={manejarCambio} />
                        </div>
                        <div className={styles.grupoFormulario}>
                            <Input label="Color principal" nombre="color" valor={formulario.color} onChange={manejarCambio} placeholder="Ej: Negro, Manchas blancas..." />
                        </div>
                        <div className={styles.grupoFormulario}>
                            <Input label="Nº de Microchip" nombre="chip" valor={formulario.chip} onChange={manejarCambio} placeholder="Código de 15 dígitos" />
                        </div>
                        <div className={styles.campoCheckbox}>
                            <label className={styles.labelCheckbox}>
                                <input type="checkbox" name="esterilizado" checked={formulario.esterilizado} onChange={manejarCambio} />
                                <span className={styles.checkboxCustom}></span>
                                <span>¿Está esterilizado o castrado?</span>
                            </label>
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className={styles.pasoContainer}>
                        <div className={styles.contenedorFoto}>
                            <label className={styles.labelFoto}>Foto de Perfil</label>

                            <div
                                className={`${styles.areaFoto} ${dragActive ? styles.areaFotoDrag : ''}`}
                                onDragEnter={handleDrag}
                                onDragLeave={handleDrag}
                                onDragOver={handleDrag}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current.click()}
                            >
                                {formulario.fotoUrl ? (
                                    <div className={styles.previewContainer}>
                                        <div className={styles.wrapperPreview}>
                                            <img src={formulario.fotoUrl} alt="Preview" className={styles.previewImg} onError={(e) => e.target.src = 'https://via.placeholder.com/200?text=Error'} />
                                            <button
                                                type="button"
                                                className={styles.botonEliminarFoto}
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    setArchivoFoto(null);
                                                    setFormulario(prev => ({ ...prev, fotoUrl: '' }));
                                                }}
                                            >
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12" /></svg>
                                            </button>
                                        </div>
                                        <button type="button" className={styles.botonCambiarFoto}>Cambiar imagen</button>
                                    </div>
                                ) : (
                                    <div className={styles.placeholderFoto}>
                                        <div className={styles.iconoPlaceholder}>
                                            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                                                <circle cx="8.5" cy="8.5" r="1.5" />
                                                <polyline points="21 15 16 10 5 21" />
                                            </svg>
                                        </div>
                                        <p style={{ fontWeight: 600, color: '#334155' }}>Arrastra una foto aquí o haz clic</p>
                                        <span className={styles.textoAyuda}>Soporta JPG, PNG (Max 5MB)</span>
                                    </div>
                                )}

                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    style={{ display: 'none' }}
                                    accept="image/*"
                                    onChange={manejarArchivo}
                                />
                            </div>
                        </div>

                        <div className={styles.campoTextarea}>
                            <label>Notas o personalidad</label>
                            <textarea
                                name="notas"
                                value={formulario.notas}
                                onChange={manejarCambio}
                                className={styles.textarea}
                                placeholder="Describe a tu mascota. ¿Qué le gusta? ¿Tiene alguna alergia?..."
                            />
                        </div>
                    </div>
                );
            default: return null;
        }
    };

    if (cargandoDatos) return <div className="cargando-app"><div className="spinner-app"></div></div>;

    return (
        <div className={styles.contenedor}>
            <ToastContainer toasts={toasts} removeToast={eliminarToast} />

            <div className={styles.formularioCard}>
                <div className={styles.encabezado}>
                    <h1 className={styles.titulo}>{esEdicion ? 'Editando a ' + formulario.nombre : 'Nueva Mascota'}</h1>
                    <p className={styles.subtitulo}>{esEdicion ? 'Actualiza los datos de tu compañero' : '¡Qué emoción! Vamos a añadir un nuevo integrante.'}</p>
                </div>

                {/* Indicador de Pasos */}
                <div className={styles.progreso}>
                    {[1, 2, 3].map((paso) => (
                        <div key={paso} className={styles.pasoProgreso}>
                            <div className={`${styles.circuloPaso} ${pasoActual >= paso ? styles.pasoActivo : ''}`}>
                                {pasoActual > paso ? (
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>
                                ) : paso}
                            </div>
                            {paso < 3 && <div className={`${styles.lineaPaso} ${pasoActual > paso ? styles.lineaActiva : ''}`}></div>}
                        </div>
                    ))}
                </div>

                <form onSubmit={manejarSubmit}>
                    {renderPaso()}

                    <div className={styles.botones}>
                        <div style={{ visibility: pasoActual > 1 ? 'visible' : 'hidden' }}>
                            <Boton
                                tipo="button"
                                variante="secundario"
                                onClick={pasoAnterior}
                            >
                                Atrás
                            </Boton>
                        </div>

                        {pasoActual < 3 ? (
                            <Boton
                                tipo="button"
                                variante="primario"
                                onClick={siguientePaso}
                            >
                                Siguiente
                            </Boton>
                        ) : (
                            <Boton
                                tipo="submit"
                                variante="primario"
                                cargando={cargando}
                            >
                                {esEdicion ? 'Guardar Cambios' : 'Finalizar Registro'}
                            </Boton>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default NuevaMascota;
