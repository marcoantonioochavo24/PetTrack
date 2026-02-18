-- ============================================
-- PetTrack - Script de Datos de Prueba
-- ============================================

USE pettrack;

-- ============================================
-- Usuarios de prueba
-- Contraseña para ambos: Demo1234!
-- Hash generado con bcrypt (10 rounds)
-- ============================================
INSERT INTO usuarios (nombre, email, password, avatar_url) VALUES
('Ana García', 'ana@pettrack.com', '$2a$10$OPtJcx79T6AvD5.91DukeuboeRZwFLciwVOsup2IMgaukihykR0rq', 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200'),
('Carlos Ruiz', 'carlos@pettrack.com', '$2a$10$MAxWKLIIgEUqr86KxDSoexKeGeoyppiba1H/wNPiga8', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200');

-- ============================================
-- Mascotas de Ana (usuario_id = 1)
-- ============================================
INSERT INTO mascotas (usuario_id, nombre, especie, raza, fecha_nacimiento, sexo, chip, color, esterilizado, foto_url, notas) VALUES
(1, 'Luna', 'perro', 'Golden Retriever', '2020-03-15', 'hembra', '982000123456789', 'Dorado', TRUE, 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=400', 'Muy cariñosa y juguetona. Le encanta nadar.'),
(1, 'Michi', 'gato', 'Siamés', '2019-07-22', 'macho', '982000987654321', 'Crema con puntas marrones', TRUE, 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=400', 'Independiente pero muy vocal. Le gusta dormir en lugares altos.');

-- ============================================
-- Mascotas de Carlos (usuario_id = 2)
-- ============================================
INSERT INTO mascotas (usuario_id, nombre, especie, raza, fecha_nacimiento, sexo, chip, color, esterilizado, foto_url, notas) VALUES
(2, 'Rocky', 'perro', 'Pastor Alemán', '2018-11-08', 'macho', '982000555666777', 'Negro y marrón', FALSE, 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=400', 'Muy protector y leal. Excelente guardián.'),
(2, 'Nala', 'gato', 'Persa', '2021-02-14', 'hembra', '982000111222333', 'Blanco', TRUE, 'https://images.unsplash.com/photo-1543852786-1cf6624b9987?w=400', 'Tranquila y elegante. Necesita cepillado diario.'),
(2, 'Max', 'perro', 'Beagle', '2022-05-20', 'macho', NULL, 'Tricolor', FALSE, 'https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=400', 'Muy enérgico y curioso. Le encanta seguir rastros.');

-- ============================================
-- Registros de salud para Luna (mascota_id = 1)
-- ============================================
INSERT INTO registros_salud (mascota_id, tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valor_numerico, proxima_fecha) VALUES
-- Vacunas
(1, 'vacuna', '2023-01-15', 'Vacuna Antirrábica', 'Vacuna anual contra la rabia', 'Dr. Martínez', 'Clínica Veterinaria San Francisco', 35.00, NULL, '2024-01-15'),
(1, 'vacuna', '2023-03-20', 'Vacuna Polivalente', 'Vacuna contra moquillo, parvovirus y hepatitis', 'Dr. Martínez', 'Clínica Veterinaria San Francisco', 45.00, NULL, '2024-03-20'),
(1, 'vacuna', '2024-01-18', 'Vacuna Antirrábica', 'Refuerzo anual', 'Dr. Martínez', 'Clínica Veterinaria San Francisco', 35.00, NULL, '2025-01-18'),
-- Visitas
(1, 'visita', '2023-06-10', 'Revisión General', 'Chequeo anual completo. Todo en orden.', 'Dr. Martínez', 'Clínica Veterinaria San Francisco', 50.00, NULL, NULL),
(1, 'visita', '2023-09-05', 'Limpieza Dental', 'Limpieza dental profesional bajo sedación', 'Dra. López', 'Clínica Veterinaria San Francisco', 120.00, NULL, NULL),
-- Pesos
(1, 'peso', '2023-01-15', 'Control de Peso', NULL, NULL, NULL, NULL, 28.5, NULL),
(1, 'peso', '2023-06-10', 'Control de Peso', NULL, NULL, NULL, NULL, 29.2, NULL),
(1, 'peso', '2023-12-15', 'Control de Peso', NULL, NULL, NULL, NULL, 30.1, NULL),
(1, 'peso', '2024-02-10', 'Control de Peso', NULL, NULL, NULL, NULL, 29.8, NULL),
-- Tratamientos
(1, 'tratamiento', '2023-08-12', 'Desparasitación Interna', 'Comprimido antiparasitario', 'Dr. Martínez', 'Clínica Veterinaria San Francisco', 15.00, NULL, '2023-11-12'),
(1, 'tratamiento', '2023-11-15', 'Desparasitación Interna', 'Comprimido antiparasitario', 'Dr. Martínez', 'Clínica Veterinaria San Francisco', 15.00, NULL, '2024-02-15');

-- ============================================
-- Registros de salud para Michi (mascota_id = 2)
-- ============================================
INSERT INTO registros_salud (mascota_id, tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valor_numerico, proxima_fecha) VALUES
-- Vacunas
(2, 'vacuna', '2023-02-10', 'Vacuna Trivalente Felina', 'Vacuna contra rinotraqueítis, calicivirus y panleucopenia', 'Dra. Fernández', 'Clínica Felina Especializada', 40.00, NULL, '2024-02-10'),
(2, 'vacuna', '2023-02-10', 'Vacuna Antirrábica', 'Vacuna anual contra la rabia', 'Dra. Fernández', 'Clínica Felina Especializada', 35.00, NULL, '2024-02-10'),
(2, 'vacuna', '2024-02-12', 'Vacuna Trivalente Felina', 'Refuerzo anual', 'Dra. Fernández', 'Clínica Felina Especializada', 40.00, NULL, '2025-02-12'),
-- Visitas
(2, 'visita', '2023-05-20', 'Revisión Anual', 'Chequeo completo. Salud excelente.', 'Dra. Fernández', 'Clínica Felina Especializada', 45.00, NULL, NULL),
(2, 'visita', '2023-10-15', 'Consulta por Vómitos', 'Bola de pelo. Recomendado malta y cepillado frecuente.', 'Dra. Fernández', 'Clínica Felina Especializada', 30.00, NULL, NULL),
-- Pesos
(2, 'peso', '2023-02-10', 'Control de Peso', NULL, NULL, NULL, NULL, 4.2, NULL),
(2, 'peso', '2023-05-20', 'Control de Peso', NULL, NULL, NULL, NULL, 4.5, NULL),
(2, 'peso', '2023-10-15', 'Control de Peso', NULL, NULL, NULL, NULL, 4.3, NULL),
(2, 'peso', '2024-02-12', 'Control de Peso', NULL, NULL, NULL, NULL, 4.4, NULL),
-- Notas
(2, 'nota', '2023-07-01', 'Cambio de Alimentación', 'Cambio a comida premium para gatos de pelo largo. Mejor digestión.', NULL, NULL, NULL, NULL, NULL);

-- ============================================
-- Registros de salud para Rocky (mascota_id = 3)
-- ============================================
INSERT INTO registros_salud (mascota_id, tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valor_numerico, proxima_fecha) VALUES
-- Vacunas
(3, 'vacuna', '2023-01-20', 'Vacuna Antirrábica', 'Vacuna anual', 'Dr. Gómez', 'Veterinaria Central', 35.00, NULL, '2024-01-20'),
(3, 'vacuna', '2023-04-10', 'Vacuna Polivalente', 'Protección múltiple', 'Dr. Gómez', 'Veterinaria Central', 45.00, NULL, '2024-04-10'),
(3, 'vacuna', '2024-01-22', 'Vacuna Antirrábica', 'Refuerzo anual', 'Dr. Gómez', 'Veterinaria Central', 35.00, NULL, '2025-01-22'),
-- Visitas
(3, 'visita', '2023-07-15', 'Revisión Semestral', 'Estado general bueno', 'Dr. Gómez', 'Veterinaria Central', 40.00, NULL, NULL),
-- Pesos
(3, 'peso', '2023-01-20', 'Control de Peso', NULL, NULL, NULL, NULL, 32.0, NULL),
(3, 'peso', '2023-07-15', 'Control de Peso', NULL, NULL, NULL, NULL, 33.5, NULL),
(3, 'peso', '2024-01-22', 'Control de Peso', NULL, NULL, NULL, NULL, 34.2, NULL),
-- Tratamientos
(3, 'tratamiento', '2023-05-10', 'Antiparasitario Externo', 'Pipeta contra pulgas y garrapatas', 'Dr. Gómez', 'Veterinaria Central', 20.00, NULL, '2023-08-10'),
(3, 'tratamiento', '2023-08-12', 'Antiparasitario Externo', 'Pipeta contra pulgas y garrapatas', 'Dr. Gómez', 'Veterinaria Central', 20.00, NULL, '2023-11-12');

-- ============================================
-- Registros de salud para Nala (mascota_id = 4)
-- ============================================
INSERT INTO registros_salud (mascota_id, tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valor_numerico, proxima_fecha) VALUES
-- Vacunas
(4, 'vacuna', '2023-03-15', 'Vacuna Trivalente Felina', 'Primera vacunación', 'Dra. Sánchez', 'Clínica Mascotas Felices', 40.00, NULL, '2024-03-15'),
(4, 'vacuna', '2024-03-18', 'Vacuna Trivalente Felina', 'Refuerzo anual', 'Dra. Sánchez', 'Clínica Mascotas Felices', 40.00, NULL, '2025-03-18'),
-- Visitas
(4, 'visita', '2023-06-20', 'Revisión General', 'Todo correcto. Recomendado cepillado diario.', 'Dra. Sánchez', 'Clínica Mascotas Felices', 45.00, NULL, NULL),
-- Pesos
(4, 'peso', '2023-03-15', 'Control de Peso', NULL, NULL, NULL, NULL, 3.8, NULL),
(4, 'peso', '2023-06-20', 'Control de Peso', NULL, NULL, NULL, NULL, 4.0, NULL),
(4, 'peso', '2024-03-18', 'Control de Peso', NULL, NULL, NULL, NULL, 4.1, NULL);

-- ============================================
-- Registros de salud para Max (mascota_id = 5)
-- ============================================
INSERT INTO registros_salud (mascota_id, tipo, fecha, titulo, descripcion, veterinario, clinica, coste, valor_numerico, proxima_fecha) VALUES
-- Vacunas
(5, 'vacuna', '2022-07-10', 'Vacuna Polivalente Cachorro', 'Primera dosis', 'Dr. Torres', 'Veterinaria El Bosque', 50.00, NULL, NULL),
(5, 'vacuna', '2022-08-15', 'Vacuna Polivalente Cachorro', 'Segunda dosis', 'Dr. Torres', 'Veterinaria El Bosque', 50.00, NULL, NULL),
(5, 'vacuna', '2023-06-20', 'Vacuna Antirrábica', 'Primera vacuna antirrábica', 'Dr. Torres', 'Veterinaria El Bosque', 35.00, NULL, '2024-06-20'),
(5, 'vacuna', '2024-06-22', 'Vacuna Antirrábica', 'Refuerzo anual', 'Dr. Torres', 'Veterinaria El Bosque', 35.00, NULL, '2025-06-22'),
-- Visitas
(5, 'visita', '2023-09-10', 'Revisión General', 'Perro joven y saludable', 'Dr. Torres', 'Veterinaria El Bosque', 40.00, NULL, NULL),
-- Pesos
(5, 'peso', '2022-07-10', 'Control de Peso', NULL, NULL, NULL, NULL, 8.5, NULL),
(5, 'peso', '2023-01-15', 'Control de Peso', NULL, NULL, NULL, NULL, 11.2, NULL),
(5, 'peso', '2023-06-20', 'Control de Peso', NULL, NULL, NULL, NULL, 12.8, NULL),
(5, 'peso', '2023-09-10', 'Control de Peso', NULL, NULL, NULL, NULL, 13.5, NULL),
(5, 'peso', '2024-02-15', 'Control de Peso', NULL, NULL, NULL, NULL, 13.8, NULL);

-- ============================================
-- Mensaje de confirmación
-- ============================================
SELECT 'Datos de prueba insertados exitosamente' AS mensaje;
SELECT 
  (SELECT COUNT(*) FROM usuarios) AS total_usuarios,
  (SELECT COUNT(*) FROM mascotas) AS total_mascotas,
  (SELECT COUNT(*) FROM registros_salud) AS total_registros;
