// Servidor Express - Punto de entrada del backend
const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { verificarConexion } = require('./config/database');
const manejarError = require('./middlewares/errorHandler');

// Importar rutas
const rutasAuth = require('./rutas/auth');
const rutasMascotas = require('./rutas/mascotas');
const rutasRegistros = require('./rutas/registros');
const rutasDashboard = require('./rutas/dashboard');

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Permitimos el acceso a las fotos subidas (ruta absoluta)
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.use(express.urlencoded({ extended: true }));

// Rutas de la API
app.use('/api/auth', rutasAuth);
app.use('/api/mascotas', rutasMascotas);
app.use('/api/registros', rutasRegistros);
app.use('/api/dashboard', rutasDashboard);

// Ruta de prueba
app.get('/', (req, res) => {
    res.json({
        mensaje: 'API de PetTrack funcionando correctamente',
        version: '1.0.0'
    });
});

// Middleware de manejo de errores (debe ir al final)
app.use(manejarError);

// Iniciar servidor
const iniciarServidor = async () => {
    try {
        // Verificar conexión a la base de datos
        await verificarConexion();

        // Iniciar servidor
        app.listen(PORT, () => {
            console.log(`\n🚀 Servidor corriendo en http://localhost:${PORT}`);
            console.log(`📊 API disponible en http://localhost:${PORT}/api`);
        });
    } catch (error) {
        console.error('Error al iniciar el servidor:', error);
        process.exit(1);
    }
};

iniciarServidor();
