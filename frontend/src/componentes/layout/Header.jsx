import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contextos/AuthContext';
import styles from './Header.module.css';

const Header = () => {
    const { usuario, logout } = useAuth();
    const navigate = useNavigate();

    const manejarLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className={styles.header}>
            <Link to="/inicio" className={styles.logo}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 5.172C10 3.782 8.423 2.679 6.5 3c-2.823.47-4.113 6.006-4 7 .08.703 1.725 1.722 3.656 1 1.261-.472 1.96-1.45 2.344-2.5" />
                    <path d="M14.267 5.172c0-1.39 1.577-2.493 3.5-2.172 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5" />
                    <path d="M8 14v.5M16 14v.5" />
                    <path d="M11.25 16.25h1.5L12 17l-.75-.75Z" />
                    <path d="M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a13.152 13.152 0 0 0-.42-3.309" />
                </svg>
                <span className={styles.logoTexto}>Pet<span>Track</span></span>
            </Link>

            <div className={styles.acciones}>
                <Link to="/perfil" className={styles.usuario}>
                    {usuario?.avatar_url ? (
                        <img src={usuario.avatar_url} alt={usuario.nombre} className={styles.usuarioAvatar} />
                    ) : (
                        <div className={styles.usuarioAvatarDefault}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" />
                            </svg>
                        </div>
                    )}
                    <span className={styles.usuarioNombre}>{usuario?.nombre?.split(' ')[0]}</span>
                </Link>

                <button className={styles.botonLogout} onClick={manejarLogout}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                    Salir
                </button>
            </div>
        </header>
    );
};

export default Header;
