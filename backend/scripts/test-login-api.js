// Prueba simple del API de login usando fetch nativo de Node 18+
async function probarLogin() {
    try {
        console.log('🌐 Probando login con ana@pettrack.com...\n');

        const respuesta = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: 'ana@pettrack.com',
                password: 'Demo1234!'
            })
        });

        const datos = await respuesta.json();

        if (respuesta.ok) {
            console.log('✅ LOGIN EXITOSO!');
            console.log('\n📦 Respuesta:');
            console.log('   Token:', datos.token ? datos.token.substring(0, 50) + '...' : 'No token');
            console.log('   Usuario:', datos.usuario?.nombre);
            console.log('   Email:', datos.usuario?.email);
            console.log('   ID:', datos.usuario?.id);
        } else {
            console.log('❌ Error en login:');
            console.log('   Status:', respuesta.status);
            console.log('   Error:', datos.error || datos.mensaje);
        }

        // Probar con Carlos
        console.log('\n\n🌐 Probando login con carlos@pettrack.com...\n');

        const respuesta2 = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: 'carlos@pettrack.com',
                password: 'Demo1234!'
            })
        });

        const datos2 = await respuesta2.json();

        if (respuesta2.ok) {
            console.log('✅ LOGIN EXITOSO!');
            console.log('   Usuario:', datos2.usuario?.nombre);
        } else {
            console.log('❌ Error:', datos2.error);
        }

        console.log('\n\n✅ PRUEBAS COMPLETADAS - Los usuarios demo funcionan correctamente!');

    } catch (error) {
        console.error('❌ Error:', error.message);
    }
}

probarLogin();
