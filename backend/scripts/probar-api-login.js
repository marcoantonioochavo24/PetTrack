// Script para probar el endpoint de login via HTTP
const axios = require('axios');

async function probarLoginHTTP() {
    try {
        console.log('🌐 Probando endpoint POST /api/auth/login\n');

        const url = 'http://localhost:5000/api/auth/login';
        const datos = {
            email: 'ana@pettrack.com',
            password: 'Demo1234!'
        };

        console.log('📤 Enviando petición a:', url);
        console.log('📋 Datos:', datos);
        console.log('');

        const respuesta = await axios.post(url, datos);

        console.log('✅ Login exitoso!');
        console.log('📦 Respuesta del servidor:');
        console.log(JSON.stringify(respuesta.data, null, 2));

        // Probar también con Carlos
        console.log('\n\n🌐 Probando con carlos@pettrack.com...\n');

        const respuesta2 = await axios.post(url, {
            email: 'carlos@pettrack.com',
            password: 'Demo1234!'
        });

        console.log('✅ Login exitoso para Carlos!');
        console.log('Usuario:', respuesta2.data.usuario.nombre);

    } catch (error) {
        console.error('❌ Error en el login:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Datos:', error.response.data);
        } else {
            console.error(error.message);
        }
    }
}

probarLoginHTTP();
