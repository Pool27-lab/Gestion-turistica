# Nivel 4 - Diagrama de código

## 1. Objetivo

Este nivel presenta la estructura interna del módulo Servicios Turísticos del Sistema Integral de Gestión Turística de Huamanga. Se describen sus componentes, responsabilidades y la interacción entre las capas de presentación, aplicación, dominio e infraestructura.

El análisis se basa en la implementación actual del proyecto.

## 2. Módulo seleccionado

**Módulo:** Servicios Turísticos.

**Responsabilidad:** gestionar los servicios ofrecidos por los establecimientos turísticos, permitiendo registrarlos, consultarlos, actualizarlos y desactivarlos.

**Archivo principal de aplicación:** `servicio-turistico.service.ts`.

## 3. Organización del código

| Capa | Archivo | Responsabilidad |
|---|---|---|
| Presentación | `servicio-turistico.routes.ts` | Define las rutas HTTP y aplica autenticación y roles. |
| Presentación | `servicio-turistico.controller.ts` | Recibe solicitudes, valida datos y genera respuestas HTTP. |
| Aplicación | `servicio-turistico.service.ts` | Ejecuta las operaciones y reglas de negocio. |
| Dominio | `servicio-turistico.entity.ts` | Define las interfaces y estructuras de datos. |
| Infraestructura | `servicio-turistico.repository.ts` | Ejecuta consultas SQL sobre PostgreSQL. |

El módulo también utiliza `EstablecimientoRepository`, perteneciente al módulo Establecimientos, para verificar la relación entre el usuario prestador y su establecimiento.

## 4. Diagrama de clases y relaciones

```mermaid
classDiagram
    class ServicioTuristicoRoutes {
        +Router router
        +POST /
        +POST /admin
        +GET /
        +GET /mis-servicios/:establecimientoId
        +PUT /:id
        +DELETE /:id
        +GET /:id
    }

    class ServicioTuristicoController {
        +listarTodos()
        +buscarPorId(id)
        +listarPropios()
        +crear()
        +crearAdministrador()
        +actualizar()
        +desactivar()
    }

    class ServicioTuristicoService {
        +listarTodos()
        +buscarPorId(id)
        +listarPorUsuario(usuarioId, establecimientoId)
        +crearPorUsuario(usuarioId, datos)
        +crearPorAdministrador(datos)
        +actualizarPorUsuario(usuarioId, servicioId, datos)
        +desactivarPorUsuario(usuarioId, servicioId)
    }

    class ServicioTuristico {
        +number id
        +number establecimiento_id
        +number categoria_id
        +string nombre
        +string descripcion
        +number precio_referencial
        +boolean estado
        +Date fecha_creacion
    }

    class CrearServicioTuristico {
        +number establecimiento_id
        +number categoria_id
        +string nombre
        +string descripcion
        +number precio_referencial
    }

    class ActualizarServicioTuristico {
        +number categoria_id
        +string nombre
        +string descripcion
        +number precio_referencial
        +boolean estado
    }

    class ServicioTuristicoRepository {
        +listarTodos()
        +buscarPorId(id)
        +listarPorEstablecimiento(establecimientoId)
        +crear(datos)
        +actualizarPorEstablecimiento(id, establecimientoId, datos)
        +desactivarPorEstablecimiento(id, establecimientoId)
    }

    class EstablecimientoRepository {
        +buscarPrestadorIdPorUsuario(usuarioId)
        +buscarPorId(id)
    }

    ServicioTuristicoRoutes --> ServicioTuristicoController
    ServicioTuristicoController --> ServicioTuristicoService
    ServicioTuristicoService --> ServicioTuristicoRepository
    ServicioTuristicoService --> EstablecimientoRepository
    ServicioTuristicoRepository ..> ServicioTuristico
    ServicioTuristicoService ..> CrearServicioTuristico
    ServicioTuristicoService ..> ActualizarServicioTuristico
```

## 5. Diagrama de secuencia: registro de un servicio turístico

El siguiente proceso representa el registro realizado por un prestador autenticado.

```mermaid
sequenceDiagram
    actor Prestador
    participant R as Rutas
    participant Auth as Middleware JWT y roles
    participant C as Controller
    participant S as Service
    participant E as EstablecimientoRepository
    participant Repo as ServicioTuristicoRepository
    participant DB as PostgreSQL

    Prestador->>R: POST /api/servicios-turisticos
    R->>Auth: Verificar token y rol PRESTADOR
    Auth->>C: Autorizar solicitud
    C->>C: Validar datos recibidos
    C->>S: crearPorUsuario(usuarioId, datos)
    S->>E: buscarPrestadorIdPorUsuario(usuarioId)
    E->>DB: Consultar prestador
    DB-->>E: prestadorId
    E-->>S: prestadorId
    S->>E: buscarPorId(establecimiento_id)
    E->>DB: Consultar establecimiento
    DB-->>E: Datos del establecimiento
    E-->>S: Establecimiento
    S->>S: Verificar propiedad y estado
    S->>Repo: crear(datos)
    Repo->>DB: INSERT INTO servicios_turisticos
    DB-->>Repo: Servicio registrado
    Repo-->>S: Servicio
    S-->>C: Servicio registrado
    C-->>Prestador: HTTP 201 Created
```

## 6. Seguridad y control de acceso

El módulo utiliza los middlewares de autenticación y autorización del módulo Usuarios.

- `verificarToken`: comprueba la autenticación mediante JWT.
- `verificarRol("ADMINISTRADOR")`: restringe las rutas administrativas.
- `verificarRol("PRESTADOR")`: restringe las rutas de gestión del prestador.

Además, el servicio verifica que el establecimiento pertenezca al prestador autenticado antes de permitir el registro, actualización o desactivación de sus servicios.

## 7. Persistencia de datos

La persistencia se realiza mediante `ServicioTuristicoRepository`, que utiliza la conexión `pool` configurada en `config/database`.

La tabla principal utilizada es:

**`servicios_turisticos`**

Operaciones implementadas:

- `SELECT`: consulta y listado de servicios.
- `INSERT`: registro de nuevos servicios.
- `UPDATE`: actualización de información.
- `UPDATE estado = FALSE`: desactivación lógica.

Las consultas utilizan parámetros para enviar los valores a PostgreSQL.

## 8. Endpoints del módulo

Las rutas se encuentran bajo el prefijo `/api/servicios-turisticos`.

| Método | Endpoint | Acceso |
|---|---|---|
| POST | `/` | Prestador |
| POST | `/admin` | Administrador |
| GET | `/` | Administrador |
| GET | `/mis-servicios/:establecimientoId` | Prestador |
| PUT | `/:id` | Prestador |
| DELETE | `/:id` | Prestador |
| GET | `/:id` | Público |

## 9. Consideraciones arquitectónicas

El módulo organiza sus responsabilidades en cuatro capas: presentación, aplicación, dominio e infraestructura.

La capa de aplicación coordina las operaciones y utiliza los repositorios concretos para acceder a los datos y verificar los establecimientos.

No se identifica una clase independiente de caso de uso ni interfaces de repositorio en los archivos revisados. Por ello, el diseño se documenta conforme a la implementación existente, sin atribuirle componentes que no están desarrollados.

## 10. Conclusión

El módulo Servicios Turísticos permite administrar los servicios asociados a establecimientos turísticos. Su organización por capas separa la recepción de solicitudes, las reglas de negocio, las estructuras de datos y el acceso a PostgreSQL. También incorpora autenticación, autorización por roles y validación de propiedad para proteger las operaciones realizadas por los prestadores.
