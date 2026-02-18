// Rutas de registros de salud
const express = require('express');
const router = express.Router();
const registroControlador = require('../controladores/registroControlador');
const verificarToken = require('../middlewares/auth');

// Todas las rutas requieren autenticación
router.use(verificarToken);

router.get('/:mascotaId', registroControlador.obtenerPorMascota);
router.post('/:mascotaId', registroControlador.crear);
router.get('/:mascotaId/pesos', registroControlador.obtenerPesos);
router.put('/:mascotaId/:id', registroControlador.actualizar);
router.delete('/:mascotaId/:id', registroControlador.eliminar);

module.exports = router;
