// Rutas de dashboard
const express = require('express');
const router = express.Router();
const dashboardControlador = require('../controladores/dashboardControlador');
const verificarToken = require('../middlewares/auth');

// Todas las rutas requieren autenticación
router.use(verificarToken);

router.get('/resumen', dashboardControlador.obtenerResumen);
router.get('/alertas', dashboardControlador.obtenerAlertas);

module.exports = router;
