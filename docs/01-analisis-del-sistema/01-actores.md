Actores del Sistema
Sistema Integral de Gestión Turística de Huamanga
Los actores son las personas o roles que interactúan con el sistema para consultar información turística o administrar los datos de la plataforma. Cada actor dispone de permisos diferenciados según sus responsabilidades.

1. Identificación de actores
ID	Actor	Descripción	Responsabilidades principales
A01	Visitante	Persona interesada en conocer la oferta turística de Huamanga. No requiere autenticación para consultar información pública.	Consultar atractivos turísticos, buscar y filtrar servicios (hoteles, restaurantes, agencias, etc.), revisar eventos y festividades, explorar rutas turísticas y visualizar ubicaciones en el mapa.
A02	Prestador turístico	Persona o representante de un establecimiento que ofrece servicios turísticos (alojamiento, gastronomía, agencias, transporte u otros). Debe autenticarse.	Registrar y actualizar la información de sus establecimientos y servicios autorizados, mantener datos de contacto, horarios e imágenes, y consultar el estado de sus publicaciones.
A03	Administrador	Usuario responsable de la gestión, supervisión y control de la plataforma. Debe autenticarse con privilegios elevados.	Administrar usuarios y roles, gestionar establecimientos, atractivos, eventos, festividades y rutas turísticas, y controlar el estado de publicación de los contenidos.
2. Relación de actores con el sistema
                    ┌─────────────────────────────────────┐
                    │  Sistema de Gestión Turística       │
                    │  de Huamanga                        │
                    └─────────────────────────────────────┘
                              ▲         ▲         ▲
                              │         │         │
                    Consulta  │  Gestiona│  Administra
                    pública   │  servicios│  todo
                              │         │         │
                         Visitante  Prestador  Administrador
Actor	¿Requiere login?	Alcance de operaciones
Visitante	No	Solo lectura de información publicada
Prestador turístico	Sí	Lectura pública + escritura sobre sus propios servicios/establecimientos
Administrador	Sí	Lectura y escritura completa (usuarios y contenidos)
3. Consideraciones sobre los actores
Visitante

Accede a toda la información publicada sin necesidad de cuenta.
Puede utilizar búsqueda, filtros por categoría y visualización en mapa.
No puede modificar ni registrar datos.
Prestador turístico

Debe autenticarse (JWT) para registrar o actualizar información.
Solo puede gestionar los establecimientos y servicios que le hayan sido asignados o que él mismo haya registrado.
Sus publicaciones pueden quedar sujetas a revisión o control de estado por parte del administrador, según las reglas definidas.
Administrador

Tiene acceso a las funciones de gestión de usuarios (roles, habilitación/deshabilitación de cuentas).
Controla el estado de publicación de establecimientos, atractivos, eventos y rutas.
Es responsable de mantener la coherencia y calidad de la información visible para los visitantes.
4. Autenticación y permisos
La autenticación se realiza mediante credenciales y tokens JWT.
El control de acceso se aplica por roles (Visitante, Prestador, Administrador).
Las rutas de consulta pública no exigen autenticación.
Las rutas de gestión (prestador y administrador) están protegidas por middleware de autenticación y de roles.
La validación de datos, la aprobación de publicaciones y el detalle de permisos por operación se definen en los requisitos funcionales y en el diseño de autenticación del sistema.

5. Resumen
Actor	Interés principal	Riesgo si no se controla
Visitante	Información confiable y actualizada	Datos desactualizados o incompletos
Prestador	Visibilidad de su oferta	Publicación de información no autorizada o incorrecta
Administrador	Control y calidad de la plataforma	Accesos indebidos o contenidos no validados