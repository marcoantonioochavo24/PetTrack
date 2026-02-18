// Rutas de autenticación
const express = require('express');
const router = express.Router();
const authControlador = require('../controladores/authControlador');
const verificarToken = require('../middlewares/auth');

// Rutas públicas
router.post('/registro', authControlador.registro);
router.post('/login', authControlador.login);

// Rutas protegidas
router.get('/perfil', verificarToken, authControlador.obtenerPerfil);
router.put('/perfil', verificarToken, authControlador.actualizarPerfil);

module.exports = router;
