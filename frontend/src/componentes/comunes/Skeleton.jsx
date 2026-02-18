// Componente de Skeleton para loading states
import React from 'react';
import styles from './Skeleton.module.css';

export const SkeletonCard = () => {
    return (
        <div className={styles.card}>
            <div className={`${styles.skeleton} ${styles.imagen}`}></div>
            <div className={styles.contenido}>
                <div className={`${styles.skeleton} ${styles.titulo}`}></div>
                <div className={`${styles.skeleton} ${styles.texto}`}></div>
                <div className={`${styles.skeleton} ${styles.textoCorto}`}></div>
            </div>
        </div>
    );
};

export const SkeletonLista = ({ items = 3 }) => {
    return (
        <div className={styles.lista}>
            {Array.from({ length: items }).map((_, index) => (
                <div key={index} className={styles.itemLista}>
                    <div className={`${styles.skeleton} ${styles.circulo}`}></div>
                    <div className={styles.textos}>
                        <div className={`${styles.skeleton} ${styles.titulo}`}></div>
                        <div className={`${styles.skeleton} ${styles.textoCorto}`}></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export const SkeletonTabla = ({ filas = 5 }) => {
    return (
        <div className={styles.tabla}>
            {Array.from({ length: filas }).map((_, index) => (
                <div key={index} className={styles.fila}>
                    <div className={`${styles.skeleton} ${styles.celda}`}></div>
                    <div className={`${styles.skeleton} ${styles.celda}`}></div>
                    <div className={`${styles.skeleton} ${styles.celda}`}></div>
                </div>
            ))}
        </div>
    );
};

const Skeleton = ({ width, height, className = '' }) => {
    return (
        <div
            className={`${styles.skeleton} ${className}`}
            style={{ width, height }}
        ></div>
    );
};

export default Skeleton;
