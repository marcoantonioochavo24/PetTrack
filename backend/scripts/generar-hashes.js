// Script para generar hashes de contraseñas para usuarios demo
const bcrypt = require('bcryptjs');

const password = 'Demo1234!';
const saltRounds = 10;

async function generarHashes() {
    console.log('Generando hashes para la contraseña: Demo1234!\n');

    // Generar 2 hashes (uno para cada usuario)
    for (let i = 1; i <= 2; i++) {
        const hash = await bcrypt.hash(password, saltRounds);
        console.log(`Usuario ${i}:`);
        console.log(hash);
        console.log('');
    }
}

generarHashes();
