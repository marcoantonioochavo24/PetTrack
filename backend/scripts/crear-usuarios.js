// Script para crear usuarios de prueba con contraseñas correctas
require('dotenv').config();
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');

async function crearUsuariosPrueba() {
    let conexion;

    try {
        // Conectar a la base de datos
        conexion = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'pettrack'
        });

        console.log('✅ Conectado a MySQL');

        // Generar hashes para la contraseña Demo1234!
        const password = 'Demo1234!';
        const hash1 = await bcrypt.hash(password, 10);
        const hash2 = await bcrypt.hash(password, 10);

        console.log('\n🔐 Hashes generados:');
        console.log('Hash Ana:', hash1);
        console.log('Hash Carlos:', hash2);

        // Eliminar usuarios existentes
        await conexion.execute('DELETE FROM usuarios');
        console.log('\n🗑️  Usuarios anteriores eliminados');

        // Insertar nuevos usuarios
        await conexion.execute(
            `INSERT INTO usuarios (nombre, email, password, avatar_url) VALUES (?, ?, ?, ?)`,
            ['Ana García', 'ana@pettrack.com', hash1, 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200']
        );

        await conexion.execute(
            `INSERT INTO usuarios (nombre, email, password, avatar_url) VALUES (?, ?, ?, ?)`,
            ['Carlos Ruiz', 'carlos@pettrack.com', hash2, 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200']
        );

        console.log('\n✅ Usuarios creados exitosamente!');
        console.log('\n📋 Credenciales de prueba:');
        console.log('   Email: ana@pettrack.com');
        console.log('   Password: Demo1234!');
        console.log('');
        console.log('   Email: carlos@pettrack.com');
        console.log('   Password: Demo1234!');

        // Verificar usuarios creados
        const [usuarios] = await conexion.execute('SELECT id, nombre, email FROM usuarios');
        console.log('\n👥 Usuarios en la base de datos:');
        usuarios.forEach(u => {
            console.log(`   ID: ${u.id}, Nombre: ${u.nombre}, Email: ${u.email}`);
        });

    } catch (error) {
        console.error('❌ Error:', error.message);
        process.exit(1);
    } finally {
        if (conexion) {
            await conexion.end();
            console.log('\n✅ Conexión cerrada');
        }
    }
}

crearUsuariosPrueba();
