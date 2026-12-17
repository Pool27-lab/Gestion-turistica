# Nivel 3 — Diagrama de Componentes

## 1. Objetivo

Este nivel describe la estructura interna del contenedor Backend API REST del Sistema Integral de Gestión Turística de Huamanga. Se identifican sus componentes principales, módulos funcionales, capas y relaciones con la base de datos.

## 2. Organización general

El backend está desarrollado con Node.js, Express y TypeScript. Utiliza una arquitectura de monolito modular, organizada en módulos funcionales.

La API expone sus servicios mediante el prefijo `/api` y centraliza el registro de rutas en `src/api/routes.ts`.

## 3. Diagrama de componentes

```mermaid
flowchart TB
    CLIENTE["Frontend web"]

    subgraph API["Backend API REST — Node.js + Express"]
        APP["app.ts<br/>Configuración de Express, CORS y Swagger"]
        ROUTES["routes.ts<br/>Registro de rutas /api"]

        subgraph USUARIOS["Módulo: Usuarios"]
            AUTH["Autenticación<br/>auth.controller / auth.service"]
            USER["Gestión de usuarios<br/>usuario.controller / usuario.service"]
            MIDDLEWARE["Middleware<br/>auth.middleware / rol.middleware"]
            AUTH --> MIDDLEWARE
            USER --> MIDDLEWARE
        end

        subgraph ESTABLECIMIENTOS["Módulo: Establecimientos"]
            EST["Controller y Service"]
            ESTREPO["establecimiento.repository"]
            EST --> ESTREPO
        end

        subgraph SERVICIOS["Módulo: Servicios turísticos"]
            SER["Controller y Service"]
            SERREPO["servicio-turistico.repository"]
            SER --> SERREPO
        end

        subgraph ATRACTIVOS["Módulo: Atractivos turísticos"]
            ATR["Controller y Service"]
            ATRREPO["atractivo-turistico.repository"]
            ATR --> ATRREPO
        end

        subgraph RUTAS["Módulo: Rutas turísticas"]
            RUT["Ruta y ubicación<br/>Controllers y Services"]
            RUTREPO["Repositorios de rutas y ubicaciones"]
            RUT --> RUTREPO
        end

        subgraph EVENTOS["Módulo: Eventos y festividades"]
            EVE["Controller y Service"]
            EVEREPO["evento-turistico.repository"]
            EVE --> EVEREPO
        end

        subgraph CATEGORIAS["Módulos de categorías"]
            CATE["Categorías de establecimientos<br/>Controller, Service y Repository"]
            CATS["Categorías de servicios<br/>Controller, Service y Repository"]
        end

        subgraph CONSULTAS["Módulo: Consultas turísticas"]
            CON["Controller y Service"]
            CONREPO["consulta-turistica.repository"]
            CON --> CONREPO
        end

        APP --> ROUTES
        ROUTES --> AUTH
        ROUTES --> USER
        ROUTES --> EST
        ROUTES --> SER
        ROUTES --> ATR
        ROUTES --> RUT
        ROUTES --> EVE
        ROUTES --> CATE
        ROUTES --> CATS
        ROUTES --> CON
    end

    DB[("Base de datos PostgreSQL<br/>Neon")]

    CLIENTE -->|"Solicitudes HTTP / JSON"| APP

    AUTH --> DB
    USER --> DB
    ESTREPO --> DB
    SERREPO --> DB
    ATRREPO --> DB
    RUTREPO --> DB
    EVEREPO --> DB
    CONREPO --> DB
    CATE --> DB
    CATS --> DB

```

## 4. Componentes principales

| Componente | Responsabilidad |
|---|---|
| app.ts | Configura Express, CORS, JSON y Swagger. |
| routes.ts | Registra las rutas de los módulos bajo el prefijo /api. |
| Usuarios | Gestiona autenticación, usuarios y control de acceso. |
| Establecimientos | Gestiona los establecimientos turísticos. |
| Categorías | Administra las categorías de establecimientos y servicios. |
| Servicios turísticos | Gestiona los servicios ofrecidos. |
| Atractivos turísticos | Administra los atractivos turísticos. |
| Rutas turísticas | Gestiona rutas y ubicaciones. |
| Eventos y festividades | Administra eventos turísticos. |
| Consultas turísticas | Proporciona consultas de información turística. |
| Repositorios | Gestionan el acceso a los datos. |
| PostgreSQL | Almacena la información del sistema. |

## 5. Organización por capas

Los módulos que cuentan con las cuatro capas presentan la siguiente organización:

- **Dominio:** contiene las entidades del negocio.
- **Aplicación:** contiene los servicios que implementan los casos de uso.
- **Infraestructura:** contiene los repositorios para el acceso a datos.
- **Presentación:** contiene controladores, rutas y, cuando corresponde, middleware.

El módulo `consultas-turisticas` cuenta con aplicación, infraestructura y presentación; no tiene una carpeta de dominio independiente.

## 6. Seguridad y documentación

- La autenticación utiliza tokens JWT.
- Las contraseñas se gestionan mediante bcrypt.
- Los middleware controlan la autenticación y los permisos por rol.
- CORS restringe los orígenes autorizados.
- Swagger permite consultar la documentación de la API en `/api/docs`.
- La especificación OpenAPI está disponible en `/api/docs.json`.

## 7. Persistencia de datos

Los repositorios de los módulos gestionan el acceso a PostgreSQL mediante la dependencia `pg`. La base de datos está alojada en Neon y es utilizada por el backend.

## 8. Consideraciones arquitectónicas

- El backend corresponde a un monolito modular.
- Los módulos se organizan por funcionalidades del sistema.
- No se implementa una arquitectura de microservicios.
- No se ha identificado una implementación de Redis ni de otro sistema de caché en las dependencias revisadas.
- La integración de mapas mediante OpenStreetMap y OSRM pertenece al frontend y no forma parte de los componentes internos del backend.

## 9. Conclusión

El backend presenta una organización modular que separa las responsabilidades de presentación, aplicación, dominio e infraestructura en los módulos que implementan estas capas. Esta estructura facilita el mantenimiento, la comprensión y la evolución del Sistema Integral de Gestión Turística de Huamanga.
