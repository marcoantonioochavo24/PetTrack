// Script para probar el login con los usuarios demo
require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

async function probarLogin() {
    let conexion;

    try {
        // Conectar a la base de datos
        conexion = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'pettrack'
        });

        console.log('✅ Conectado a MySQL\n');

        // Probar login con Ana
        console.log('🔐 Probando login con ana@pettrack.com...');
        const email = 'ana@pettrack.com';
        const password = 'Demo1234!';

        const [usuarios] = await conexion.execute(
            'SELECT * FROM usuarios WHERE email = ?',
            [email]
        );

        if (usuarios.length === 0) {
            console.log('❌ Usuario no encontrado');
            return;
        }

        const usuario = usuarios[0];
        console.log(`✅ Usuario encontrado: ${usuario.nombre} (ID: ${usuario.id})`);

        // Verificar contraseña
        const passwordValida = await bcrypt.compare(password, usuario.password);

        if (passwordValida) {
            console.log('✅ Contraseña correcta!');

            // Generar token JWT
            const token = jwt.sign(
                { id: usuario.id, email: usuario.email },
                process.env.JWT_SECRET || 'mi_secreto_super_seguro_para_jwt_2024',
                { expiresIn: '7d' }
            );

            console.log('✅ Token JWT generado correctamente');
            console.log('\n📋 Respuesta del login:');
            console.log({
                exito: true,
                token: token.substring(0, 50) + '...',
                usuario: {
                    id: usuario.id,
                    nombre: usuario.nombre,
                    email: usuario.email
                }
            });
        } else {
            console.log('❌ Contraseña incorrecta');
        }

        // Probar también con Carlos
        console.log('\n\n🔐 Probando login con carlos@pettrack.com...');
        const [usuarios2] = await conexion.execute(
            'SELECT * FROM usuarios WHERE email = ?',
            ['carlos@pettrack.com']
        );

        if (usuarios2.length > 0) {
            const usuario2 = usuarios2[0];
            const passwordValida2 = await bcrypt.compare(password, usuario2.password);

            if (passwordValida2) {
                console.log(`✅ Login exitoso para ${usuario2.nombre}!`);
            } else {
                console.log('❌ Contraseña incorrecta para Carlos');
            }
        }

    } catch (error) {
        console.error('❌ Error:', error.message);
    } finally {
        if (conexion) {
            await conexion.end();
            console.log('\n✅ Prueba completada');
        }
    }
}

probarLogin();
