# Sistema Integral de Gestión Turística de Huamanga

Plataforma web orientada a la gestión, consulta y difusión de los recursos turísticos de la provincia de Huamanga, Ayacucho. Permite a los visitantes consultar información turística, a los prestadores administrar sus establecimientos y servicios, y a los administradores gestionar los contenidos y usuarios de la plataforma.

**Repositorio:** https://github.com/Pool27-lab/Sistema-Integral-Gestion-Turistica-Huamanga-2026

**Aplicación web:** https://turismo-huamanga.vercel.app/

**API:** https://api-turismo-huamanga.onrender.com

---

## 1. Descripción del proyecto

El Sistema Integral de Gestión Turística de Huamanga busca centralizar información turística y facilitar su administración mediante una plataforma web.

El sistema contempla tres tipos de actores:

- **Visitante:** consulta atractivos turísticos, establecimientos, servicios, eventos, festividades y rutas publicadas. No necesita iniciar sesión.
- **Prestador turístico:** accede mediante autenticación para gestionar sus establecimientos y servicios autorizados.
- **Administrador:** administra usuarios y contenidos turísticos de la plataforma.

## 2. Funcionalidades principales

- Consulta de atractivos turísticos y sus detalles.
- Búsqueda y filtrado de establecimientos y servicios turísticos.
- Consulta de eventos y festividades.
- Visualización de rutas turísticas y puntos de interés.
- Visualización geográfica mediante mapas interactivos.
- Registro y actualización de información por prestadores autorizados.
- Administración de establecimientos, atractivos, eventos y rutas.
- Administración de usuarios y roles.
- Autenticación y autorización mediante JWT.

## 3. Tecnologías utilizadas

### Frontend

| Tecnología | Versión declarada |
|---|---:|
| React | 19.3.1 |
| TypeScript | 7.0.2 |
| Vite | 8.4.x |
| Tailwind CSS | 4.3.5 |
| React Router DOM | 7.18.7 |
| Axios | 1.22.0 |
| Leaflet | 1.9.4 |
| React Leaflet | 5.0.0 |
| Lucide React | 1.87.0 |

### Backend

| Tecnología | Versión declarada |
|---|---:|
| Node.js | 24.x o compatible |
| Express | 5.3.0 |
| TypeScript | 7.0.2 |
| PostgreSQL | Base de datos relacional |
| node-postgres (pg) | 8.23.1 |
| JSON Web Token | 9.0.3 |
| bcrypt | 6.0.0 |
| dotenv | 18.0.10 |

### Infraestructura y herramientas

- **Vercel:** despliegue del frontend.
- **Render:** despliegue de la API.
- **Neon:** servicio de base de datos PostgreSQL.
- **Git y GitHub:** control de versiones y alojamiento del código.
- **k6:** pruebas de rendimiento y carga.

## 4. Arquitectura del sistema

El proyecto utiliza una arquitectura de **monolito modular**, organizada por módulos funcionales y capas inspiradas en Clean Architecture.

La estructura principal del backend es:

```text
backend/
└── src/
    ├── api/
    ├── config/
    └── modules/
        ├── atractivos-turisticos/
        ├── categorias-establecimiento/
        ├── categorias-servicio/
        ├── consultas-turisticas/
        ├── establecimientos/
        ├── eventos-festividades/
        ├── rutas-turisticas/
        ├── servicios-turisticos/
        └── usuarios/
```

La mayoría de los módulos utiliza las siguientes capas:

- **Presentación:** rutas y controladores HTTP.
- **Aplicación:** casos de uso y coordinación de operaciones.
- **Dominio:** entidades y reglas de negocio.
- **Infraestructura:** persistencia y acceso a datos.

El módulo `consultas-turisticas` no contiene una carpeta de dominio independiente.

## 5. Estructura del repositorio

```text
Sistema-Integral-Gestion-Turistica-Huamanga/
│
├── backend/
│   ├── database/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
│
├── docs/
│   ├── 01-analisis-del-sistema/
│   ├── 02-arquitectura-del-software/
│   ├── 04-modelo-c4/
│   └── ...
│
├── img/
│
├── tests/
│   └── k6/
│
└── README.md
```

## 6. Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js y npm.
- PostgreSQL o una instancia de PostgreSQL en Neon.
- Git.
- Visual Studio Code u otro editor de código.

## 7. Instalación y ejecución

### 7.1. Clonar el repositorio

```bash
git clone https://github.com/Pool27-lab/Sistema-Integral-Gestion-Turistica-Huamanga-2026.git

cd Sistema-Integral-Gestion-Turistica-Huamanga-2026
```

### 7.2. Configurar el backend

Ingresar a la carpeta:

```bash
cd backend
npm install
```

Crear el archivo `.env` dentro de `backend/`:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=nombre_base
DB_USER=usuario
DB_PASSWORD=contraseña
DB_SSL=false

JWT_SECRET=colocar_un_secreto_seguro

FRONTEND_URL=http://localhost:5173
```

Reemplazar los valores de conexión por los correspondientes a la base de datos que se utilizará. Para Neon, configurar `DB_SSL=true` según la configuración del proyecto.

Iniciar el backend:

```bash
npm run dev
```

La API estará disponible en:

```text
http://localhost:3000/api
```

Comprobar el estado del servidor:

```text
http://localhost:3000/api/health
```

### 7.3. Configurar el frontend

Abrir otra terminal e ingresar a la carpeta:

```bash
cd frontend
npm install
```

Crear el archivo `.env` dentro de `frontend/`:

```env
VITE_API_URL=http://localhost:3000/api
```

Iniciar el frontend:

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:5173
```

## 8. Despliegue

El proyecto cuenta con los siguientes servicios publicados:

| Componente | Plataforma | Dirección |
|---|---|---|
| Frontend | Vercel | https://turismo-huamanga.vercel.app/ |
| Backend API | Render | https://api-turismo-huamanga.onrender.com |
| API Health | Render | https://api-turismo-huamanga.onrender.com/api/health |
| Base de datos | Neon | PostgreSQL |

La variable de producción del frontend es:

```env
VITE_API_URL=https://api-turismo-huamanga.onrender.com/api
```

## 9. Pruebas y validación

El proyecto contempla diferentes actividades de validación:

- Compilación del frontend mediante `npm run build`.
- Análisis estático del frontend mediante `npm run lint`.
- Verificación de tipos del backend mediante `npm run typecheck`.
- Pruebas de carga con k6 sobre endpoints seleccionados de la API.

**Importante:** el comando `npm test` del backend todavía no tiene configurado un framework de pruebas; por tanto, no se debe considerar que existen pruebas unitarias automatizadas implementadas.

## 10. Seguridad

El sistema contempla:

- Autenticación mediante JSON Web Token (JWT).
- Protección de contraseñas mediante bcrypt.
- Control de acceso según roles.
- Separación de operaciones públicas y privadas.
- Validación de permisos para las operaciones de los prestadores.

Las variables de entorno y credenciales no deben subirse al repositorio. Los archivos `.env` deben mantenerse fuera del control de versiones.

## 11. Alcance del proyecto

El sistema está orientado a la gestión y difusión de información turística de Huamanga.

Fuera del alcance inicial se consideran:

- Reservas turísticas.
- Pagos electrónicos.
- Calificaciones y comentarios de usuarios.

## 12. Autor

**Proyecto académico:** Sistema Integral de Gestión Turística de Huamanga.

**Universidad:** Universidad Nacional de San Cristóbal de Huamanga.

**Escuela Profesional:** Ingeniería de Sistemas.

**Año:** 2026.

---

Desarrollado como proyecto académico para contribuir a la difusión, organización y gestión de la información turística de Huamanga, Ayacucho.