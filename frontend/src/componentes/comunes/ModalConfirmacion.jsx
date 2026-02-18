import React from 'react';
import styles from './Modal.module.css'; // Reutilizamos estilos base o creamos nuevos si es necesario
import Boton from './Boton';

const ModalConfirmacion = ({ titulo, mensaje, alConfirmar, alCancelar, tipo = 'peligro' }) => {
    return (
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <div className={styles.header}>
                    <h3 className={tipo === 'peligro' ? styles.textoPeligro : ''}>{titulo}</h3>
                    <button className={styles.cerrar} onClick={alCancelar}>&times;</button>
                </div>
                <div className={styles.body}>
                    <p>{mensaje}</p>
                </div>
                <div className={styles.footer}>
                    <Boton tipo="button" variante="secundario" onClick={alCancelar}>Cancelar</Boton>
                    <Boton
                        tipo="button"
                        variante={tipo === 'peligro' ? 'peligro' : 'primario'}
                        onClick={alConfirmar}
                    >
                        Confirmar
                    </Boton>
                </div>
            </div>
        </div>
    );
};

export default ModalConfirmacion;
