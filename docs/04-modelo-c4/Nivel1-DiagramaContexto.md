# Nivel 1 — Diagrama de Contexto del Sistema

## Sistema Integral de Gestión Turística de Huamanga

### 1. Objetivo

Representar el Sistema Integral de Gestión Turística de Huamanga como una unidad, identificando a las personas que interactúan con él y los servicios externos con los que se comunica.

Este nivel permite comprender el propósito y los límites del sistema sin mostrar detalles internos de implementación.

| Aspecto | Descripción |
|---|---|
| Pregunta que responde | ¿Qué es el sistema, quién lo utiliza y con qué sistemas externos se integra? |
| Audiencia | Docentes, usuarios, responsables del proyecto y equipo de desarrollo. |
| Qué no muestra | Tecnologías internas, servidores, bases de datos ni módulos de software. |
| Siguiente nivel | Nivel 2 — Diagrama de Contenedores. |

### 2. Diagrama de contexto

```mermaid
flowchart TB
    V["A01 — Visitante"]
    P["A02 — Prestador turístico"]
    A["A03 — Administrador"]

    subgraph SISTEMA["Sistema Integral de Gestión Turística de Huamanga"]
        S["Plataforma de gestión y consulta de información turística"]
    end

    OSM["OpenStreetMap<br/>Mapas y datos cartográficos"]
    OSRM["OSRM<br/>Cálculo de rutas e indicaciones"]
    GM["Google Maps<br/>Navegación externa"]

    V -->|"Consulta atractivos, servicios, rutas y eventos"| S
    P -->|"Gestiona sus establecimientos y servicios autorizados"| S
    A -->|"Administra usuarios y contenido turístico"| S

    S <-->|"Carga de mapas y teselas cartográficas"| OSM
    S <-->|"Solicita recorridos y recibe rutas calculadas"| OSRM
    S -->|"Abre indicaciones de navegación"| GM
```

### 3. Personas (usuarios)

| Persona | Descripción | Qué hace en el sistema |
|---|---|---|
| Visitante | Persona interesada en conocer los atractivos y servicios turísticos de Huamanga. | Consulta atractivos turísticos, establecimientos, servicios, ubicaciones, rutas, eventos y festividades. |
| Prestador turístico | Persona o representante de un establecimiento que ofrece servicios turísticos. | Gestiona la información de sus establecimientos y servicios autorizados, incluyendo descripciones, horarios y contactos. |
| Administrador | Responsable de la gestión y supervisión de la plataforma. | Administra usuarios, prestadores turísticos, establecimientos, servicios, atractivos, rutas y eventos. |

### 4. Sistemas externos

| Sistema | Tipo | Responsabilidad |
|---|---|---|
| OpenStreetMap | Sistema externo | Proporciona información cartográfica mediante teselas utilizadas para visualizar los mapas. |
| OSRM | Servicio externo de enrutamiento | Calcula recorridos en automóvil y proporciona geometría, distancia, duración e indicaciones. |
| Google Maps | Servicio externo | Permite abrir la navegación externa hacia el destino seleccionado. |

### 5. Relaciones

| Origen | Destino | Descripción |
|---|---|---|
| Visitante | Sistema turístico | Consulta información sobre atractivos, establecimientos, servicios, rutas y eventos. |
| Prestador turístico | Sistema turístico | Gestiona la información de sus establecimientos y servicios autorizados. |
| Administrador | Sistema turístico | Administra usuarios y contenido turístico. |
| Sistema turístico | OpenStreetMap | Solicita los recursos cartográficos para mostrar los mapas. |
| Sistema turístico | OSRM | Envía coordenadas para calcular recorridos y recibe información de las rutas. |
| Sistema turístico | Google Maps | Abre un enlace externo con el origen y destino para facilitar la navegación. |

Las relaciones entre las personas y la plataforma representan interacciones funcionales. Los servicios externos se consumen mediante solicitudes web y enlaces de navegación.

### 6. Decisiones y supuestos

| N.º | Decisión o supuesto | Motivo |
|---|---|---|
| 1 | El sistema centraliza la información turística de Huamanga. | Facilita la consulta de información desde una sola plataforma. |
| 2 | Se utiliza OpenStreetMap para visualizar mapas. | Permite mostrar información cartográfica sin desarrollar un servicio de mapas propio. |
| 3 | Se utiliza OSRM para calcular recorridos en automóvil. | Permite obtener distancias, duraciones e indicaciones de ruta. |
| 4 | Google Maps se utiliza como alternativa de navegación externa. | Facilita que el usuario continúe su recorrido mediante un servicio de navegación. |
| 5 | Los prestadores gestionan únicamente la información que les corresponde. | Mantiene el control y la integridad de los datos de cada establecimiento. |
| 6 | El sistema no contempla reservas, pagos ni compra de entradas. | El alcance se centra en la consulta y gestión de información turística. |

### 7. Alcance y límites

El sistema permite consultar y gestionar información turística mediante una plataforma web. Para la visualización cartográfica y el cálculo de recorridos utiliza servicios externos.

La información de los mapas y los cálculos de rutas dependen de la disponibilidad de los proveedores externos. El sistema no desarrolla ni administra directamente la infraestructura cartográfica de OpenStreetMap, OSRM o Google Maps.

### 8. Conclusión

El diagrama de contexto identifica a los visitantes, prestadores turísticos y administradores como actores principales del sistema. Asimismo, representa las integraciones implementadas con OpenStreetMap, OSRM y Google Maps, que complementan las funcionalidades de ubicación y navegación turística de Huamanga.