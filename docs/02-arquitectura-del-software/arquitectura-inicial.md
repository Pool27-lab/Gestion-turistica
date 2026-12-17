## Diagrama de arquitectura inicial

![Arquitectura del Sistema Integral de Gestión Turística de Huamanga](arquitectura.png)

## Diagrama Mermaid

flowchart TD

subgraph ACTORES["ACTORES"]
    Visitante["Visitante"]
    Prestador["Prestador turístico"]
    Admin["Administrador"]
end

subgraph PRESENTACION["PRESENTACIÓN"]
    Web["Aplicación web<br/>React + TypeScript"]
    API["API REST<br/>Node.js + Express"]
end

subgraph NEGOCIO["LÓGICA DE NEGOCIO"]
    Usuarios["Gestión de usuarios"]
    Servicios["Gestión de servicios turísticos"]
    Atractivos["Gestión de atractivos turísticos"]
    Eventos["Gestión de eventos y festividades"]
    Rutas["Gestión de rutas turísticas"]
    Busqueda["Búsqueda y consultas"]
end

subgraph DATOS["ACCESO Y ALMACENAMIENTO DE DATOS"]
    Acceso["Capa de acceso a datos"]
    Cache["Caché<br/>Redis"]
    BD[("Base de datos<br/>PostgreSQL")]
end

subgraph INFRA["INFRAESTRUCTURA"]
    Balanceador["Balanceador de carga<br/>Nginx"]
    Backend["Instancias del backend<br/>Node.js + Express"]
end

subgraph EXTERNOS["SISTEMAS EXTERNOS"]
    Mapas["Proveedor de mapas"]
    DatosTurismo["Fuentes de información turística"]
end

Visitante --> Web
Prestador --> Web
Admin --> Web

Web --> Balanceador
Balanceador --> Backend
Backend --> API
API --> NEGOCIO

NEGOCIO --> Acceso
Acceso --> BD
Busqueda --> Cache
Cache --> BD

NEGOCIO --> Mapas
DatosTurismo -.-> Acceso

Usuarios ~~~ Servicios
Servicios ~~~ Atractivos
Atractivos ~~~ Eventos
Eventos ~~~ Rutas
Rutas ~~~ Busqueda

style ACTORES fill:#222,stroke:#fff,stroke-width:2px,color:#fff
style PRESENTACION fill:#222,stroke:#fff,stroke-width:2px,color:#fff
style NEGOCIO fill:#222,stroke:#fff,stroke-width:2px,color:#fff
style DATOS fill:#222,stroke:#fff,stroke-width:2px,color:#fff
style INFRA fill:#222,stroke:#fff,stroke-width:2px,color:#fff
style EXTERNOS fill:#222,stroke:#fff,stroke-width:2px,color:#fff

Descripción

La arquitectura inicial del Sistema Integral de Gestión Turística de Huamanga se organiza en tres capas principales y contempla componentes de infraestructura que complementan su funcionamiento.

Presentación: permite la interacción de los visitantes, prestadores turísticos y administradores mediante una aplicación web desarrollada con React y TypeScript. Las solicitudes se envían al backend mediante una API REST.

Lógica de negocio: contiene los módulos encargados de gestionar usuarios, servicios turísticos, atractivos, eventos, festividades, rutas y búsquedas de información.

Acceso y almacenamiento de datos: permite centralizar las operaciones de consulta y modificación de información mediante una capa de acceso a datos, PostgreSQL y Redis como mecanismo de caché.

Además, se consideran componentes de infraestructura como Nginx, que distribuye las solicitudes entre las instancias del backend, y sistemas externos como un proveedor de mapas y fuentes de información turística.