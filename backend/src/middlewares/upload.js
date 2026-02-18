const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Ruta absoluta para la carpeta de subidas
const dirSubidas = path.join(__dirname, '..', '..', 'uploads');
if (!fs.existsSync(dirSubidas)) {
    fs.mkdirSync(dirSubidas, { recursive: true });
}

// Configuración de almacenamiento
const almacenamiento = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, dirSubidas);
    },
    filename: (req, file, cb) => {
        // Usamos un timestamp para evitar nombres duplicados
        const ext = path.extname(file.originalname);
        const nombreUnico = `${Date.now()}-${Math.round(Math.random() * 1E9)}${ext}`;
        cb(null, nombreUnico);
    }
});

// Filtro para aceptar solo imágenes
const filtroArchivo = (req, file, cb) => {
    const tiposPermitidos = /jpeg|jpg|png|gif|webp/;
    const extEsValida = tiposPermitidos.test(path.extname(file.originalname).toLowerCase());
    const mimeEsValido = tiposPermitidos.test(file.mimetype);

    if (extEsValida && mimeEsValido) {
        return cb(null, true);
    }
    cb(new Error('Solo se permiten archivos de imagen'));
};

const upload = multer({
    storage: almacenamiento,
    fileFilter: filtroArchivo,
    limits: { fileSize: 5 * 1024 * 1024 } // Limite de 5MB
});

module.exports = upload;
