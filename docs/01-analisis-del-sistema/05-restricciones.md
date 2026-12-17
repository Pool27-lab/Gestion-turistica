Restricciones
Sistema Integral de Gestión Turística de Huamanga
Las restricciones son condiciones y limitaciones que orientan el análisis, diseño, desarrollo e implementación del sistema. Fijan los límites tecnológicos, arquitectónicos y funcionales del proyecto y deben respetarse en las decisiones de construcción.

RC01 — Alcance geográfico del sistema
El sistema está orientado a proporcionar información turística de Huamanga, Ayacucho.
La información publicada debe corresponder a establecimientos, atractivos, eventos, festividades y rutas comprendidas dentro de ese ámbito geográfico.

Impacto: limita el contenido al territorio definido; no se contempla, en esta versión, cobertura nacional ni de otras regiones.

RC02 — Acceso mediante aplicación web
El sistema se implementa como aplicación web accesible desde navegadores compatibles (computadoras, tabletas y teléfonos móviles), sin requerir instalación de una aplicación nativa.

Impacto: el canal principal de acceso es el navegador; la interfaz debe ser responsive.

Implementación real: SPA con React + TypeScript + Vite.

RC03 — Arquitectura del sistema
La solución debe respetar una separación de responsabilidades entre:

Presentación (interfaz de usuario)
Lógica de negocio (reglas y casos de uso)
Acceso a datos (persistencia)
La organización de componentes debe facilitar el mantenimiento y la ampliación.

Impacto: condiciona la estructura del código (monolito modular + Clean Architecture por módulo).

RC04 — Tecnologías seleccionadas
El desarrollo utiliza las tecnologías establecidas para el proyecto:

Capa	Tecnología
Frontend	React + TypeScript + Vite
Backend	Node.js + Express + TypeScript
Base de datos	PostgreSQL
Caché	Redis
Balanceador	Nginx
Pruebas de carga	k6
La integración de estos componentes debe mantener compatibilidad entre sí.

Impacto: fija el stack; cambios de tecnología requieren justificación y reevaluación arquitectónica.

RC05 — Persistencia de información
Los datos que deban conservarse entre sesiones se almacenan de forma persistente en PostgreSQL.
Usuarios, establecimientos, servicios, atractivos, eventos, rutas y demás registros se gestionan mediante un modelo de datos organizado (scripts en backend/database/).

Impacto: PostgreSQL es la fuente de verdad; no se usan archivos planos como almacén principal.

RC06 — Control de acceso y permisos
Las funcionalidades restringidas solo están disponibles para usuarios con los permisos correspondientes.
El sistema diferencia las operaciones de:

Visitante (consulta pública)
Prestador turístico (gestión de lo autorizado)
Administrador (gestión completa)
Impacto: obliga a autenticación (JWT) y autorización por roles en las rutas protegidas.

RC07 — Integridad y confiabilidad de la información
La información registrada debe cumplir las validaciones y reglas del sistema.
Se deben evitar registros incompletos, inconsistentes o duplicados que afecten la calidad de lo presentado a los visitantes.

Impacto: validaciones en backend + restricciones en PostgreSQL + control de permisos antes de escribir.

RC08 — Fuentes de información turística
La información incorporada debe proceder de fuentes identificables y verificables (instituciones públicas, entidades de turismo, establecimientos y responsables autorizados).

Los datos de prueba usados en desarrollo deben distinguirse de la información real.

Impacto: exige trazabilidad del origen de los datos y cuidado al publicar contenido.

RC09 — Disponibilidad de servicios externos
Las funcionalidades que dependen de servicios externos (mapas, geolocalización, recursos multimedia) quedan condicionadas por la disponibilidad, las características técnicas y las condiciones de uso de esos servicios.

Impacto: el mapa (MapaRuta) y cualquier integración externa pueden degradarse si el proveedor no está disponible; el resto del sistema debe seguir operando en lo posible.

RC10 — Alcance funcional inicial
La primera versión del sistema se centra en la consulta y gestión de información turística:

Establecimientos y servicios
Atractivos
Eventos y festividades
Rutas turísticas
Usuarios y roles
Fuera de alcance inicial:

Reservas
Pagos electrónicos
Compra de entradas
Transacciones comerciales
Calificaciones y comentarios de usuarios
Su incorporación requeriría aprobación explícita y ampliación del alcance.

Resumen de restricciones
ID	Restricción	Impacto principal
RC01	Alcance geográfico	Solo información de Huamanga
RC02	Aplicación web	Acceso por navegador; interfaz responsive
RC03	Arquitectura en capas	Separación presentación / negocio / datos
RC04	Tecnologías fijas	React, Node/Express, PostgreSQL, Redis, Nginx, k6
RC05	Persistencia	PostgreSQL como almacén principal
RC06	Control de acceso	Roles: visitante, prestador, administrador
RC07	Integridad de datos	Validaciones + restricciones en BD
RC08	Fuentes de información	Origen verificable; datos de prueba separados
RC09	Servicios externos	Mapas y multimedia dependientes del proveedor
RC10	Alcance funcional inicial	Sin reservas, pagos ni transacciones
Consideraciones
Las tecnologías indicadas corresponden al stack implementado y deben mantenerse coherentes con las decisiones arquitectónicas.
La incorporación de nuevos módulos se evalúa según alcance, recursos y restricción RC10.
La información turística se mantiene actualizada mediante los mecanismos de gestión (prestador y administrador).
La integración con servicios externos debe contemplar fallos y degradación controlada.
Las restricciones pueden revisarse solo ante cambios justificados de alcance o arquitectura.