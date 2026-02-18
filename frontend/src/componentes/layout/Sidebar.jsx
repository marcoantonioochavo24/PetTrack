import React from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Sidebar.module.css';

const Sidebar = () => {
    const getClassName = ({ isActive }) =>
        `${styles.enlace} ${isActive ? styles.activo : ''}`;

    return (
        <aside className={styles.sidebar}>
            <nav className={styles.nav}>
                <NavLink to="/inicio" className={getClassName}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                        <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    Inicio
                </NavLink>

                <NavLink to="/nueva-mascota" className={getClassName}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="16" /><line x1="8" y1="12" x2="16" y2="12" />
                    </svg>
                    Nueva Mascota
                </NavLink>

                <div className={styles.separador}></div>

                <NavLink to="/perfil" className={getClassName}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                    </svg>
                    Mi Perfil
                </NavLink>
            </nav>
        </aside>
    );
};

export default Sidebar;
