Componentes arquitectónicos
Sistema Integral de Gestión Turística de Huamanga
1. Propósito
Identificar los componentes del sistema, sus responsabilidades y sus relaciones, alineados con el código desplegado y con los requisitos funcionales.

2. Capa de presentación (Frontend)
Componente	Responsabilidad	Evidencia en código
Interfaz del visitante	Consultar atractivos, servicios, eventos, rutas y detalles	features/atractivos, hoteles, restaurantes, agencias, eventos, rutas
Interfaz del prestador	Registrar y actualizar servicios/establecimientos autorizados	features/prestador/PrestadorDashboard.tsx
Panel de administración	Gestionar usuarios y contenidos turísticos	features/admin/AdminDashboard.tsx
Autenticación (UI)	Login y gestión de sesión	features/auth/
Mapa	Visualizar rutas y ubicaciones	components/mapa/MapaRuta.tsx
Cliente API	Comunicación HTTP con el backend	services/api.ts
3. Capa de lógica de negocio (Backend – módulos)
Componente	Responsabilidad	Carpeta
API REST	Entrada HTTP, rutas, validación de request, manejo de errores	api/ / routes del servidor
Usuarios y permisos	Registro, login JWT, roles, habilitación de cuentas	modules/usuarios/
Establecimientos	CRUD y publicación de establecimientos	modules/establecimientos/
Servicios turísticos	CRUD de servicios asociados a establecimientos	modules/servicios-turisticos/
Categorías de establecimiento	Catálogo de categorías de establecimientos	modules/categorias-establecimiento/
Categorías de servicio	Catálogo de categorías de servicios	modules/categorias-servicio/
Atractivos turísticos	CRUD y publicación de atractivos	modules/atractivos-turisticos/
Eventos y festividades	CRUD y publicación de eventos	modules/eventos-festividades/
Rutas turísticas	CRUD de rutas y ubicaciones/puntos de interés	modules/rutas-turisticas/
Consultas turísticas	Búsquedas y consultas consolidadas para el visitante	modules/consultas-turisticas/
Estructura interna de cada módulo (Clean Architecture):

modules/<nombre>/
├── dominio/            # entidades + interfaces de repositorio
├── aplicacion/         # services / casos de uso
├── infraestructura/    # repositorios PostgreSQL
└── presentacion/       # controllers + routes
4. Capa de acceso a datos
Componente	Responsabilidad
Repositorios	Implementan las interfaces del dominio; ejecutan SQL sobre PostgreSQL
PostgreSQL	Almacén persistente de usuarios, roles, establecimientos, servicios, atractivos, eventos, rutas y categorías
Redis	Caché temporal de consultas frecuentes (listados/detalles de lectura)
Scripts de referencia: backend/database/schema.sql y scripts de datos por dominio.

5. Relaciones principales
Las interfaces (frontend) envían solicitudes al backend vía API REST.
El módulo de usuarios valida identidad y roles en operaciones restringidas.
Los módulos de gestión procesan el dominio correspondiente.
Consultas turísticas reutiliza operaciones de los módulos de lectura.
Todos los módulos de negocio acceden a datos solo a través de repositorios.
El frontend no accede directamente a PostgreSQL ni a Redis.
flowchart TB
    subgraph PRESENTACION["Presentación"]
        IV["Visitante"]
        IP["Prestador"]
        IA["Administrador"]
    end

    subgraph NEGOCIO["Backend – módulos"]
        SEG["Usuarios / Auth"]
        BUS["Consultas turísticas"]
        EST["Establecimientos"]
        SER["Servicios"]
        ATR["Atractivos"]
        EVE["Eventos"]
        RUT["Rutas"]
        CAT["Categorías"]
    end

    subgraph DATOS["Datos"]
        REP["Repositorios"]
        REDIS["Redis"]
        BD[("PostgreSQL")]
    end

    IV --> BUS
    IP --> SEG
    IP --> SER
    IP --> EST
    IA --> SEG
    IA --> EST
    IA --> ATR
    IA --> EVE
    IA --> RUT
    IA --> CAT

    BUS --> EST
    BUS --> SER
    BUS --> ATR
    BUS --> EVE
    BUS --> RUT

    SEG --> REP
    EST --> REP
    SER --> REP
    ATR --> REP
    EVE --> REP
    RUT --> REP
    CAT --> REP
    BUS --> REDIS

    REP --> BD
    REDIS --> BD
6. Trazabilidad con requisitos (resumen)
Grupo de RF	Componentes principales
RF01–RF03, RF51	Atractivos + Consultas + Mapa
RF04–RF07	Consultas + Servicios + Establecimientos + Categorías
RF08–RF11	Eventos + Consultas
RF12–RF14	Rutas + Consultas
RF15–RF18, RF50	Establecimientos/Servicios + Mapa
RF19–RF24	Servicios + Establecimientos + Usuarios (auth/roles)
RF25–RF28	Establecimientos + Usuarios
RF29–RF33	Usuarios
RF34–RF37	Atractivos
RF38–RF41	Eventos
RF42–RF46	Rutas
RF47–RF49	Usuarios (JWT + middlewares)
7. Conclusión
Los componentes reflejan el monolito modular implementado: cada dominio tiene su módulo con Clean Architecture, el frontend se organiza por features y el acceso a datos se centraliza en repositorios sobre PostgreSQL, con Redis para lecturas frecuentes.