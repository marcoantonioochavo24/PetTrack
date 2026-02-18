-- ============================================
-- PetTrack - Script de Creación de Base de Datos
-- ============================================

-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS pettrack CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE pettrack;

-- ============================================
-- Tabla: usuarios
-- ============================================
CREATE TABLE IF NOT EXISTS usuarios (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  avatar_url VARCHAR(500) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Tabla: mascotas
-- ============================================
CREATE TABLE IF NOT EXISTS mascotas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT NOT NULL,
  nombre VARCHAR(100) NOT NULL,
  especie VARCHAR(50) NOT NULL,
  raza VARCHAR(100) DEFAULT NULL,
  fecha_nacimiento DATE DEFAULT NULL,
  sexo ENUM('macho', 'hembra') DEFAULT NULL,
  chip VARCHAR(50) DEFAULT NULL,
  color VARCHAR(50) DEFAULT NULL,
  esterilizado BOOLEAN DEFAULT FALSE,
  foto_url VARCHAR(500) DEFAULT NULL,
  notas TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  INDEX idx_usuario (usuario_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Tabla: registros_salud
-- ============================================
CREATE TABLE IF NOT EXISTS registros_salud (
  id INT AUTO_INCREMENT PRIMARY KEY,
  mascota_id INT NOT NULL,
  tipo ENUM('vacuna', 'visita', 'peso', 'tratamiento', 'nota') NOT NULL,
  fecha DATE NOT NULL,
  titulo VARCHAR(200) NOT NULL,
  descripcion TEXT DEFAULT NULL,
  veterinario VARCHAR(150) DEFAULT NULL,
  clinica VARCHAR(150) DEFAULT NULL,
  coste DECIMAL(10, 2) DEFAULT NULL,
  valor_numerico DECIMAL(10, 2) DEFAULT NULL COMMENT 'Para peso en kg u otros valores numéricos',
  proxima_fecha DATE DEFAULT NULL COMMENT 'Para vacunas o tratamientos recurrentes',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (mascota_id) REFERENCES mascotas(id) ON DELETE CASCADE,
  INDEX idx_mascota (mascota_id),
  INDEX idx_tipo (tipo),
  INDEX idx_fecha (fecha),
  INDEX idx_proxima_fecha (proxima_fecha)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Mensaje de confirmación
-- ============================================
SELECT 'Base de datos PetTrack creada exitosamente' AS mensaje;
