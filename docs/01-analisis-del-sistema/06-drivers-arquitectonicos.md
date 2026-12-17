Drivers Arquitectónicos
Sistema Integral de Gestión Turística de Huamanga
Los drivers arquitectónicos son los requisitos, atributos de calidad y restricciones que influyen de forma decisiva en el diseño del sistema. Priorizan qué aspectos deben resolverse primero al definir la arquitectura, considerando a visitantes, prestadores y administradores, y el contexto de alta demanda en festividades de Huamanga.

DA01 — Organización arquitectónica
Campo	Contenido
Origen	RC03 — Separación de responsabilidades
Necesidad	Organizar el sistema en componentes con responsabilidades claras para facilitar desarrollo, comprensión y mantenimiento
Decisión	Arquitectura en tres capas (presentación, lógica de negocio, acceso a datos) + monolito modular con Clean Architecture por módulo
Impacto	Reduce acoplamiento; permite modificar un módulo sin afectar innecesariamente otros
Verificación	Revisar que cada módulo respete dominio / aplicacion / infraestructura / presentacion y que las dependencias apunten hacia el dominio
Evidencia en el sistema	Estructura real de backend/modules/* y frontend por features/
DA02 — Rendimiento y concurrencia
Campo	Contenido
Origen	AC01 — Rendimiento; AC02 — Concurrencia
Necesidad	Que los visitantes consulten atractivos, servicios, eventos y rutas con tiempos adecuados, incluso con muchos usuarios simultáneos
Decisión	Optimizar consultas a PostgreSQL, usar Redis para caché de lecturas frecuentes y evitar operaciones innecesarias entre capas
Impacto	Menores tiempos de respuesta y mejor comportamiento bajo carga
Verificación	Pruebas de carga con k6 (50, 100, 250, 500 VU); objetivo: 95 % de consultas ≤ 3 s
Evidencia en el sistema	Redis en arquitectura; script tests/k6/api-load-test.js
DA03 — Escalabilidad
Campo	Contenido
Origen	AC04 — Escalabilidad; AC02 — Concurrencia
Necesidad	Atender picos de demanda (Semana Santa, carnavales) sin degradar el servicio de forma crítica
Decisión	Backend ejecutable en múltiples instancias; Nginx como balanceador de carga; JWT sin estado en servidor
Impacto	Permite subir capacidad de procesamiento de forma horizontal
Verificación	Comparar tiempos y errores con 1 vs N instancias de backend bajo la misma carga
Evidencia en el sistema	Nginx en decisiones de despliegue; API stateless con JWT
DA04 — Seguridad y control de acceso
Campo	Contenido
Origen	AC05 — Seguridad; RC06 — Control de acceso
Necesidad	Que cada actor solo ejecute las operaciones permitidas y que la información esté protegida
Decisión	Autenticación JWT + autorización por roles (Visitante, Prestador, Administrador); validación de permisos antes de operaciones restringidas
Impacto	Reduce accesos indebidos y modificaciones no autorizadas
Verificación	Pruebas por rol: rutas públicas, rutas de prestador y rutas de administrador (401/403 cuando corresponda)
Evidencia en el sistema	auth.middleware, rol.middleware, módulo usuarios
DA05 — Persistencia e integridad de la información
Campo	Contenido
Origen	RC05 — Persistencia; AC08 — Integridad
Necesidad	Conservar de forma correcta usuarios, establecimientos, servicios, atractivos, eventos y rutas
Decisión	PostgreSQL como almacén principal; capa de repositorios por módulo; validaciones en dominio/aplicación
Impacto	Datos organizados, relacionados y recuperables
Verificación	Comprobar persistencia, integridad referencial y rechazo de datos inválidos
Evidencia en el sistema	backend/database/*.sql; repositorios en infraestructura/ de cada módulo
DA06 — Disponibilidad y recuperación
Campo	Contenido
Origen	AC03 — Disponibilidad; AC09 — Recuperabilidad
Necesidad	Mantener la plataforma usable en temporada alta y poder recuperar datos ante fallos
Decisión	Balanceo con Nginx, gestión de errores, supervisión de instancias y respaldos periódicos de PostgreSQL
Impacto	Menor tiempo de interrupción y menor riesgo de pérdida de datos
Verificación	Pruebas de restauración de backups y reinicio controlado de instancias
Evidencia en el sistema	Arquitectura con balanceador; políticas de backup documentadas en despliegue
DA07 — Mantenibilidad
Campo	Contenido
Origen	AC06 — Mantenibilidad; RC03 — Separación de responsabilidades
Necesidad	Corregir, actualizar y ampliar funcionalidades sin impacto innecesario
Decisión	Módulos por dominio; Clean Architecture; principios SOLID; dependencias controladas
Impacto	Facilita pruebas, cambios y evolución del sistema
Verificación	Cambios localizados en un módulo + pruebas de regresión sobre módulos relacionados
Evidencia en el sistema	Misma plantilla de carpetas en todos los módulos del backend
DA08 — Usabilidad y accesibilidad de la información
Campo	Contenido
Origen	AC07 — Usabilidad; RC02 — Aplicación web
Necesidad	Que el visitante encuentre información turística con facilidad desde distintos dispositivos
Decisión	Interfaz web responsive (React); navegación por categorías; búsqueda y filtros; mapa interactivo
Impacto	Mejor experiencia de consulta en móvil, tablet y escritorio
Verificación	Pruebas de uso en distintos tamaños de pantalla; tareas de búsqueda y consulta completadas sin dificultad grave
Evidencia en el sistema	Features del frontend (atractivos, hoteles, eventos, rutas, etc.) y MapaRuta.tsx
Resumen de drivers
ID	Driver	Origen	Influencia principal
DA01	Organización arquitectónica	RC03	Estructura en capas + monolito modular
DA02	Rendimiento y concurrencia	AC01, AC02	Redis, consultas optimizadas, k6
DA03	Escalabilidad	AC02, AC04	Nginx + múltiples instancias
DA04	Seguridad y control de acceso	AC05, RC06	JWT + roles
DA05	Persistencia e integridad	RC05, AC08	PostgreSQL + repositorios
DA06	Disponibilidad y recuperación	AC03, AC09	Balanceo + backups
DA07	Mantenibilidad	AC06, RC03	Clean Architecture + SOLID
DA08	Usabilidad	AC07, RC02	SPA responsive + mapa
Conclusión
Los drivers establecen las prioridades reales del diseño: organización modular, rendimiento bajo carga, escalado horizontal, seguridad por roles, persistencia confiable, disponibilidad, mantenibilidad y usabilidad móvil.

Cada driver se vincula a evidencia del sistema desplegado (módulos, Redis, Nginx, JWT, k6, PostgreSQL, React), de modo que las decisiones arquitectónicas no quedan solo en el plano teórico, sino justificadas por la implementación.