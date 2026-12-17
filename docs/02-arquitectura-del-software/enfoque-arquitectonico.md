Enfoque y estilo arquitectónico
Sistema Integral de Gestión Turística de Huamanga
1. Enfoque seleccionado
Separación de responsabilidades + atributos de calidad desde el diseño, implementado como:

Estilo externo: monolito modular (un backend desplegable, varios módulos).
Estilo interno por módulo: Clean Architecture.
Frontend: SPA React separada, comunicada por API REST.
No se adoptó microservicios en esta versión: el volumen y el equipo se benefician de un solo despliegue con límites claros entre dominios.

2. Principios de diseño arquitectónico
2.1 Separación de responsabilidades
Presentación: UI y experiencia de usuario.
Aplicación/negocio: casos de uso y reglas.
Dominio: entidades e interfaces.
Infraestructura: PostgreSQL, Redis, adaptadores externos.
2.2 Seguridad desde el diseño
JWT + roles (Visitante, Prestador, Administrador).
Middlewares de autenticación y de rol antes de operaciones restringidas.
Validación de pertenencia (el prestador solo gestiona lo suyo).
2.3 Rendimiento de las consultas
Redis para lecturas frecuentes.
Consultas orientadas a listados y búsquedas del visitante.
Verificación con k6 (objetivo: 95 % ≤ 3 s).
2.4 Preparación para el crecimiento
Backend horizontal detrás de Nginx.
JWT stateless (sin afinidad de sesión obligatoria).
Módulos que se pueden ampliar sin rediseñar todo el sistema.
2.5 Integridad y persistencia
PostgreSQL como fuente de verdad.
Validaciones de dominio + restricciones de BD.
Scripts de esquema en backend/database/.
2.6 Facilidad de mantenimiento
Misma plantilla de carpetas en todos los módulos.
SOLID + patrones Repository / Adapter / Decorator.
Pruebas localizadas por módulo.
3. Estilo: monolito modular
Backend (una unidad de despliegue)
├── modules/usuarios
├── modules/establecimientos
├── modules/servicios-turisticos
├── modules/categorias-establecimiento
├── modules/categorias-servicio
├── modules/atractivos-turisticos
├── modules/eventos-festividades
├── modules/rutas-turisticas
└── modules/consultas-turisticas
Reglas del estilo:

Un solo proceso/aplicación backend.
Comunicación entre módulos por API pública en memoria (index del módulo), no por HTTP interno.
Cada módulo accede preferentemente a sus tablas.
Integraciones externas solo vía adaptadores.
Clean Architecture dentro de cada módulo.
4. Relación con los drivers
Driver	Criterio de diseño aplicado
DA01 Organización	Capas + módulos + Clean Architecture
DA02 Rendimiento / concurrencia	Redis + k6 + consultas optimizadas
DA03 Escalabilidad	Nginx + N instancias de backend
DA04 Seguridad	JWT + roles + middlewares
DA05 Persistencia	PostgreSQL + repositorios
DA06 Disponibilidad	Balanceo + backups
DA07 Mantenibilidad	SOLID + límites de módulo
DA08 Usabilidad	SPA responsive + features por rol
5. Verificación del enfoque
Tipo de prueba	Qué valida
Funcionales	HU / RF de consulta y gestión
Autorización	Roles y permisos (401/403)
Carga (k6)	Rendimiento y concurrencia
Regresión	Cambios localizados en un módulo
Usabilidad	Navegación en móvil y escritorio
Restore	Recuperación desde backup de PostgreSQL
6. Conclusión
El enfoque combina un monolito modular fácil de operar con Clean Architecture y SOLID dentro de cada módulo. Responde a los drivers de calidad del proyecto y se refleja de forma directa en la estructura de carpetas del sistema desplegado.