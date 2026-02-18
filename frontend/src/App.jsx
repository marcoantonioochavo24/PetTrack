// Aplicación Principal con Rutas
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider, useAuth } from './contextos/AuthContext';

// Layout
import Header from './componentes/layout/Header';
import Sidebar from './componentes/layout/Sidebar';

// Páginas
import Login from './paginas/Login';
import Registro from './paginas/Registro';
import Inicio from './paginas/Inicio';
import NuevaMascota from './paginas/NuevaMascota';
import Perfil from './paginas/Perfil';
import DetalleMascota from './paginas/DetalleMascota';

import './App.css';

// Componente de Ruta Protegida
const RutaProtegida = ({ children }) => {
    const { estaAutenticado, cargando } = useAuth();
    if (cargando) {
        return (
            <div className="cargando-app">
                <div className="spinner-app"></div>
            </div>
        );
    }
    return estaAutenticado ? children : <Navigate to="/login" />;
};

// Componente de Ruta Pública
const RutaPublica = ({ children }) => {
    const { estaAutenticado, cargando } = useAuth();
    if (cargando) {
        return (
            <div className="cargando-app">
                <div className="spinner-app"></div>
            </div>
        );
    }
    return !estaAutenticado ? children : <Navigate to="/inicio" />;
};

// Layout con Header + Sidebar
const LayoutProtegido = () => (
    <div className="layout-app">
        <Header />
        <div className="layout-contenido">
            <Sidebar />
            <main className="layout-main">
                <Outlet />
            </main>
        </div>
    </div>
);

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Rutas públicas */}
                    <Route path="/login" element={<RutaPublica><Login /></RutaPublica>} />
                    <Route path="/registro" element={<RutaPublica><Registro /></RutaPublica>} />

                    {/* Rutas protegidas con layout */}
                    <Route element={<RutaProtegida><LayoutProtegido /></RutaProtegida>}>
                        <Route path="/inicio" element={<Inicio />} />
                        <Route path="/nueva-mascota" element={<NuevaMascota />} />
                        <Route path="/mascota/:id" element={<DetalleMascota />} />
                        <Route path="/mascota/:id/editar" element={<NuevaMascota />} />
                        <Route path="/perfil" element={<Perfil />} />
                    </Route>

                    {/* Redirecciones */}
                    <Route path="/" element={<Navigate to="/inicio" />} />
                    <Route path="/dashboard" element={<Navigate to="/inicio" />} />
                    <Route path="/mascotas" element={<Navigate to="/inicio" />} />
                    <Route path="*" element={<Navigate to="/inicio" />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
