# Nivel 2 — Diagrama de Contenedores

## Sistema Integral de Gestión Turística de Huamanga

### 1. Objetivo

Representar los principales contenedores del Sistema Integral de Gestión Turística de Huamanga, sus responsabilidades, tecnologías y relaciones.

El modelo C4 utiliza el término contenedor para representar una aplicación o almacén de datos. No significa necesariamente que se utilice Docker.

### 2. Contenedores implementados

**C01 — Aplicación web**

Interfaz utilizada por visitantes, prestadores turísticos y administradores para consultar y gestionar la información del sistema.

- **Responsabilidad:** presentar información turística, gestionar las interacciones de los usuarios y consumir los servicios de la API.
- **Tecnologías:** React, TypeScript, Vite, React Router DOM, Axios y Tailwind CSS.
- **Despliegue:** Vercel.
- **URL:** https://turismo-huamanga.vercel.app/

**C02 — Backend / API REST**

Aplicación encargada de procesar las solicitudes del frontend, aplicar las reglas de negocio, validar los datos y controlar los permisos de acceso.

- **Responsabilidad:** gestionar usuarios, establecimientos, servicios turísticos, atractivos, rutas, ubicaciones y eventos.
- **Tecnologías:** Node.js, Express, TypeScript y PostgreSQL mediante el cliente `pg`.
- **Seguridad:** autenticación mediante JWT, contraseñas protegidas con bcrypt y control de acceso basado en roles.
- **Organización interna:** monolito modular con separación de responsabilidades basada en Clean Architecture.
- **Despliegue:** Render.
- **URL:** https://api-turismo-huamanga.onrender.com/

**C03 — Base de datos**

Almacén persistente que conserva la información utilizada por el sistema.

- **Responsabilidad:** almacenar y recuperar los datos de usuarios, establecimientos, servicios turísticos, atractivos, rutas, ubicaciones y eventos.
- **Tecnología:** PostgreSQL.
- **Servicio de alojamiento:** Neon.
- **Acceso:** realizado exclusivamente desde el backend mediante conexiones a PostgreSQL.

### 3. Diagrama de contenedores

```mermaid
flowchart TB
    V["A01 — Visitante"]
    P["A02 — Prestador turístico"]
    A["A03 — Administrador"]

    subgraph SISTEMA["Sistema Integral de Gestión Turística de Huamanga"]
        direction TB

        subgraph VERCEL["C01 — Frontend | Vercel"]
            WEB["Aplicación web<br/>React + TypeScript + Vite"]
        end

        subgraph RENDER["C02 — Backend | Render"]
            API["API REST<br/>Node.js + Express + TypeScript<br/>JWT y reglas de negocio"]
        end

        subgraph NEON["C03 — Base de datos | Neon"]
            DB[("PostgreSQL<br/>Persistencia de información")]
        end

        WEB -->|"HTTPS / JSON"| API
        API -->|"Consultas SQL"| DB
    end

    V -->|"Consulta información turística"| WEB
    P -->|"Gestiona sus establecimientos y servicios"| WEB
    A -->|"Administra usuarios e información"| WEB
```

### 4. Descripción de las relaciones

- **Visitante → Aplicación web:** consulta atractivos turísticos, establecimientos, servicios, eventos y rutas.
- **Prestador turístico → Aplicación web:** gestiona sus establecimientos y servicios autorizados.
- **Administrador → Aplicación web:** administra usuarios y la información turística del sistema.
- **Aplicación web → Backend:** envía solicitudes HTTP a la API REST utilizando JSON y HTTPS en producción.
- **Backend → Base de datos:** ejecuta consultas SQL para registrar, consultar y actualizar información en PostgreSQL.

### 5. Seguridad y comunicación

La comunicación entre el frontend y el backend se realiza mediante una API REST.

Los principales mecanismos de seguridad implementados son:

- Autenticación mediante JSON Web Token (JWT).
- Protección de contraseñas mediante bcrypt.
- Control de acceso según los roles ADMINISTRADOR y PRESTADOR.
- Validación de solicitudes en el backend.
- Configuración de CORS para controlar los orígenes autorizados.
- Uso de HTTPS en los servicios desplegados.

### 6. Relación con la arquitectura del software

La arquitectura se organiza en tres contenedores principales:

| Contenedor | Responsabilidad | Tecnología |
|---|---|---|
| Aplicación web | Presentación e interacción | React + TypeScript |
| Backend / API REST | Reglas de negocio y seguridad | Node.js + Express |
| Base de datos | Persistencia de información | PostgreSQL |

El backend utiliza una organización modular que separa responsabilidades de presentación, aplicación y acceso a datos.

La aplicación web no accede directamente a PostgreSQL. Todas las operaciones de persistencia se realizan mediante el backend.

### 7. Despliegue de la solución

El sistema se encuentra distribuido en tres servicios:

| Componente | Plataforma | Dirección |
|---|---|---|
| Frontend | Vercel | https://turismo-huamanga.vercel.app/ |
| Backend | Render | https://api-turismo-huamanga.onrender.com/ |
| Base de datos | Neon | PostgreSQL |

El frontend consume la API desplegada en Render, mientras que el backend establece la conexión con la base de datos PostgreSQL alojada en Neon.

### 8. Conclusión

El modelo C4 de contenedores representa la arquitectura implementada del Sistema Integral de Gestión Turística de Huamanga. La separación entre frontend, backend y base de datos permite distribuir las responsabilidades del sistema, facilitar su mantenimiento y mantener un acceso controlado a la información.