// Rutas de mascotas
const express = require('express');
const router = express.Router();
const mascotaController = require('../controladores/mascotaControlador');
const checkAuth = require('../middlewares/auth');
const upload = require('../middlewares/upload');

router.use(checkAuth);

// Rutas con soporte para subida de archivos
router.post('/', upload.single('foto'), mascotaController.crearMascota);
router.get('/', mascotaController.obtenerMascotas);
router.get('/:id', mascotaController.obtenerMascota);
router.put('/:id', upload.single('foto'), mascotaController.actualizarMascota);
router.delete('/:id', mascotaController.eliminarMascota);

module.exports = router;
