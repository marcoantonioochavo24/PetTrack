import React, { useState } from 'react';
import Boton from '../comunes/Boton';
import Input from '../comunes/Input';
import registroService from '../../servicios/registroService';
import { useToast } from '../../contextos/useToast';
import styles from './ModalRegistro.module.css';

const ModalRegistro = ({ mascotaId, alCerrar, alGuardar }) => {
    const { error: mostrarError, exito: mostrarExito } = useToast();
    const [cargando, setCargando] = useState(false);
    const [tipo, setTipo] = useState('vacuna'); // vacuna, peso, visita
    const [datos, setDatos] = useState({
        fecha: new Date().toISOString().split('T')[0],
        descripcion: '',
        notas: '',
        peso: '',
        proximaFecha: ''
    });

    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setDatos(prev => ({ ...prev, [name]: value }));
    };

    const manejarSubmit = async (e) => {
        e.preventDefault();
        setCargando(true);
        try {
            const payload = {
                tipo,
                fecha: datos.fecha,
                titulo: tipo === 'vacuna' ? datos.descripcion : (tipo === 'peso' ? 'Control de peso' : 'Visita veterinaria'),
                descripcion: datos.descripcion || (tipo === 'peso' ? `Peso: ${datos.peso} kg` : ''),
                notas: datos.notas,
                proximaFecha: datos.proximaFecha || null
            };

            await registroService.crear(mascotaId, payload);
            mostrarExito('Registro añadido');
            if (alGuardar) alGuardar();
            alCerrar();
        } catch (err) {
            console.error(err);
            mostrarError('Error al guardar registro');
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h3>Nuevo Registro</h3>
                    <button className={styles.cerrar} onClick={alCerrar}>&times;</button>
                </div>
                <form onSubmit={manejarSubmit}>
                    <div className={styles.tabs}>
                        <button
                            type="button"
                            className={`${styles.tab} ${tipo === 'vacuna' ? styles.activo : ''}`}
                            onClick={() => setTipo('vacuna')}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10 2l3 3-5 5-3-3zM2 13l3 3 5-5-3-3zM15 7l2 2M12 4l2 2" /></svg>
                            Vacuna
                        </button>
                        <button
                            type="button"
                            className={`${styles.tab} ${tipo === 'peso' ? styles.activo : ''}`}
                            onClick={() => setTipo('peso')}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 3v18M3 12h18" /></svg>
                            Peso
                        </button>
                        <button
                            type="button"
                            className={`${styles.tab} ${tipo === 'visita' ? styles.activo : ''}`}
                            onClick={() => setTipo('visita')}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="12" cy="12" r="10" /><path d="M12 8v4M12 16h.01" /></svg>
                            Visita
                        </button>
                    </div>

                    <div className={styles.body}>
                        <Input label="Fecha" tipo="date" nombre="fecha" valor={datos.fecha} onChange={manejarCambio} requerido />

                        {tipo === 'vacuna' && (
                            <>
                                <Input label="Vacuna" nombre="descripcion" valor={datos.descripcion} onChange={manejarCambio} placeholder="Ej: Rabia, Polivalente..." requerido />
                                <Input label="Próxima Dosis (Recordatorio)" tipo="date" nombre="proximaFecha" valor={datos.proximaFecha} onChange={manejarCambio} />
                            </>
                        )}

                        {tipo === 'peso' && (
                            <Input label="Peso (kg)" type="number" step="0.1" nombre="peso" valor={datos.peso} onChange={manejarCambio} requerido />
                        )}

                        {tipo === 'visita' && (
                            <Input label="Motivo" nombre="descripcion" valor={datos.descripcion} onChange={manejarCambio} placeholder="Ej: Revisión anual..." requerido />
                        )}

                        <div className={styles.notas}>
                            <label>Notas Adicionales</label>
                            <textarea name="notas" value={datos.notas} onChange={manejarCambio} rows="3"></textarea>
                        </div>
                    </div>

                    <div className={styles.footer}>
                        <Boton tipo="button" variante="secundario" onClick={alCerrar}>Cancelar</Boton>
                        <Boton tipo="submit" cargando={cargando}>Guardar</Boton>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ModalRegistro;
