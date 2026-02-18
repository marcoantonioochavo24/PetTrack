# PetTrack - Aplicación de Gestión de Salud de Mascotas


PetTrack es una aplicación web full-stack profesional para gestionar la salud de tus mascotas. Registra vacunas, visitas al veterinario, peso, tratamientos y notas de forma organizada y visual.

## Tecnologías Utilizadas

### Backend
- **Node.js** + **Express** - Servidor y API REST
- **MySQL** - Base de datos relacional
- **JWT** - Autenticación segura
- **Bcrypt** - Cifrado de contraseñas
- **Arquitectura**: Rutas → Controladores → Servicios → Repositorios

### Frontend
- **React 18** - Librería de interfaz de usuario
- **React Router v6** - Navegación
- **Axios** - Cliente HTTP
- **Recharts** - Gráficas de peso
- **CSS Modules** - Estilos modulares

## Requisitos Previos

- **Node.js** (v14 o superior)
- **MySQL** (v5.7 o superior)
- **npm** o **yarn**

## Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd "Pet Track"
```

### 2. Configurar la Base de Datos

Ejecuta los scripts SQL en MySQL:

```bash
# Crear la base de datos y tablas
mysql -u root -p < backend/database/schema.sql

# Cargar datos de prueba
mysql -u root -p < backend/database/seed.sql
```

### 3. Configurar el Backend

```bash
cd backend

# Instalar dependencias
npm install

# Crear archivo .env (copia de .env.example)
cp .env.example .env

# Editar .env con tus credenciales de MySQL
# PORT=5000
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=tu_password
# DB_NAME=pettrack
# JWT_SECRET=tu_secreto_super_seguro
```

### 4. Configurar el Frontend

```bash
cd ../frontend

# Instalar dependencias
npm install

# Crear archivo .env (copia de .env.example)
cp .env.example .env

# El archivo debe contener:
# REACT_APP_API_URL=http://localhost:5000
```

### 5. Iniciar la Aplicación

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

El servidor estará corriendo en `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

La aplicación estará disponible en `http://localhost:3000`

## 👤 Usuarios de Prueba

La base de datos incluye 2 usuarios de prueba con mascotas y registros:

| Email | Contraseña | Mascotas |
|-------|------------|----------|
| ana@pettrack.com | Demo1234! | Luna (Golden Retriever), Michi (Siamés) |
| carlos@pettrack.com | Demo1234! | Rocky (Pastor Alemán), Nala (Persa), Max (Beagle) |

## Estructura del Proyecto

```
Pet Track/
├── backend/
│   ├── src/
│   │   ├── config/           # Configuración de BD
│   │   ├── middlewares/      # Middlewares (auth, errores)
│   │   ├── repositorios/     # Capa de acceso a datos
│   │   ├── servicios/        # Lógica de negocio
│   │   ├── controladores/    # Controladores de rutas
│   │   ├── rutas/            # Definición de endpoints
│   │   └── server.js         # Servidor Express
│   ├── database/
│   │   ├── schema.sql        # Creación de tablas
│   │   └── seed.sql          # Datos de prueba
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── componentes/
    │   │   ├── comunes/      # Componentes reutilizables
    │   │   └── layout/       # Header, Sidebar
    │   ├── paginas/          # Páginas de la app
    │   ├── contextos/        # Context API (Auth)
    │   ├── servicios/        # Servicios de API
    │   ├── utils/            # Utilidades
    │   ├── App.jsx           # Componente principal
    │   ├── index.jsx         # Punto de entrada
    │   └── index.css         # Estilos globales
    ├── public/
    ├── .env.example
    └── package.json
```

# Autor

Desarrollado por: Marco Antonio Ochavo Fernández
