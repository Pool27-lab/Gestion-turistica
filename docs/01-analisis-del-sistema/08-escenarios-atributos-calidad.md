Escenarios de Atributos de Calidad
Sistema Integral de Gestión Turística de Huamanga
1. Introducción
Los escenarios de atributos de calidad describen situaciones concretas para evaluar el comportamiento esperado del sistema. Sirven como referencia de verificación de las decisiones arquitectónicas (Redis, Nginx, JWT, PostgreSQL, Clean Architecture, k6, etc.).

Se cubren: rendimiento, disponibilidad, concurrencia, escalabilidad, seguridad, mantenibilidad, usabilidad, integridad y recuperabilidad.

2. AC-ESC01 — Rendimiento
Campo	Descripción
Atributo	Rendimiento
Estímulo	Un visitante busca o lista establecimientos, atractivos, eventos o rutas
Ambiente	Carga normal o elevada; datos de prueba representativos
Respuesta esperada	El sistema devuelve resultados sin demoras innecesarias
Medida	≥ 95 % de las consultas de prueba responden en ≤ 3 segundos
Cómo se verifica	Script k6 (tests/k6/api-load-test.js) sobre endpoints de listado/búsqueda
Soporte arquitectónico	Redis, consultas optimizadas, build Vite
3. AC-ESC02 — Disponibilidad
Campo	Descripción
Atributo	Disponibilidad
Estímulo	Un visitante accede durante temporada alta (Semana Santa, carnavales)
Respuesta esperada	Las funciones principales de consulta permanecen disponibles; si hay interrupción, se informa de forma comprensible
Medida	Objetivo inicial 99 % de disponibilidad mensual (según recursos de despliegue)
Cómo se verifica	Registro de uptime/interrupciones; reinicio controlado de instancias detrás de Nginx
Soporte arquitectónico	Nginx, múltiples instancias, supervisión
4. AC-ESC03 — Concurrencia
Campo	Descripción
Atributo	Concurrencia
Estímulo	Muchos visitantes consultan y buscan información al mismo tiempo
Respuesta esperada	El sistema atiende las solicitudes sin errores generalizados ni inconsistencias de datos
Medida	Pruebas con 50, 100, 250 y 500 usuarios virtuales; registrar p95, errores y throughput
Cómo se verifica	k6 con ramp-up de VUs sobre API de consulta
Soporte arquitectónico	Nginx, Redis, JWT stateless, pool de conexiones a PostgreSQL
5. AC-ESC04 — Escalabilidad
Campo	Descripción
Atributo	Escalabilidad
Estímulo	Aumenta de forma progresiva el número de usuarios y de solicitudes
Respuesta esperada	Se pueden añadir instancias de backend y mantener un comportamiento aceptable
Medida	Comparar 1 vs N instancias: tiempos de respuesta, tasa de error y uso de recursos
Cómo se verifica	Misma batería k6 con distinta cantidad de nodos detrás de Nginx
Soporte arquitectónico	Balanceador Nginx + backend horizontal + caché Redis
6. AC-ESC05 — Seguridad
Campo	Descripción
Atributo	Seguridad
Estímulo	Un visitante intenta una operación de administrador, o un prestador intenta modificar un servicio ajeno
Respuesta esperada	El sistema deniega la operación (401/403) y no aplica cambios no autorizados
Medida	Matriz de pruebas por rol: visitante, prestador, administrador
Cómo se verifica	Llamadas a rutas protegidas con y sin token; token de prestador en rutas de admin; edición de recurso no propio
Soporte arquitectónico	JWT, auth.middleware, rol.middleware
7. AC-ESC06 — Mantenibilidad
Campo	Descripción
Atributo	Mantenibilidad
Estímulo	Un desarrollador modifica la consulta o el registro de un módulo (p. ej. establecimientos o atractivos)
Respuesta esperada	El cambio se localiza en el módulo correspondiente sin romper otros dominios
Medida	Alcance del diff + pruebas de regresión en módulos relacionados
Cómo se verifica	Cambiar un service/repository de un módulo y ejecutar pruebas de ese módulo y de consultas dependientes
Soporte arquitectónico	Monolito modular + Clean Architecture + SOLID
8. AC-ESC07 — Usabilidad
Campo	Descripción
Atributo	Usabilidad
Estímulo	Un visitante nuevo entra desde un teléfono móvil para buscar atractivos y establecimientos
Respuesta esperada	Puede navegar, buscar y comprender la información sin dificultades importantes
Medida	Tasa de éxito en tareas (buscar atractivo, ver detalle, ver evento/ruta) y observaciones de uso
Cómo se verifica	Pruebas de uso en móvil/tablet/escritorio; checklist de navegación y formularios
Soporte arquitectónico	SPA React responsive; features por sección; MapaRuta
9. AC-ESC08 — Integridad y confiabilidad de la información
Campo	Descripción
Atributo	Integridad / confiabilidad
Estímulo	Un prestador o administrador registra o actualiza un establecimiento, servicio o atractivo
Respuesta esperada	Se validan campos obligatorios; se rechazan datos inválidos; no se guardan inconsistencias
Medida	Casos válidos → 2xx y persistencia correcta; casos inválidos → 4xx y sin escritura indebida
Cómo se verifica	Pruebas de API con payloads válidos/inválidos; revisión de restricciones en PostgreSQL
Soporte arquitectónico	Validaciones de dominio/aplicación + FK/constraints en BD + control de permisos
10. AC-ESC09 — Recuperabilidad
Campo	Descripción
Atributo	Recuperabilidad
Estímulo	Fallo que afecta el acceso a PostgreSQL o la integridad de los datos almacenados
Respuesta esperada	Se restaura la información desde respaldos y se recupera el servicio
Medida	Tiempo de restauración y completitud de los datos recuperados
Cómo se verifica	Ejercicio controlado de restore de backup; reinicio de instancias
Soporte arquitectónico	Backups de PostgreSQL; balanceador para reponer nodos de backend
11. Resumen de escenarios
ID	Atributo	Situación	Verificación principal	Herramienta / evidencia
AC-ESC01	Rendimiento	Búsqueda/listado	Tiempo de respuesta (≤ 3 s, 95 %)	k6
AC-ESC02	Disponibilidad	Temporada alta	Uptime / interrupciones	Monitoreo + Nginx
AC-ESC03	Concurrencia	Muchos usuarios a la vez	Errores y p95 bajo carga	k6 (50–500 VU)
AC-ESC04	Escalabilidad	Más usuarios e instancias	1 vs N nodos	k6 + Nginx
AC-ESC05	Seguridad	Acceso no autorizado	401/403 y sin efectos	Pruebas por rol
AC-ESC06	Mantenibilidad	Cambio en un módulo	Regresión localizada	Tests + estructura modular
AC-ESC07	Usabilidad	Consulta desde móvil	Tareas completadas	Pruebas de uso
AC-ESC08	Integridad	Alta/edición de datos	Validación + constraints	API + PostgreSQL
AC-ESC09	Recuperabilidad	Fallo de BD	Restore de backup	Procedimiento de respaldo
12. Conclusión
Los escenarios traducen los atributos de calidad en pruebas concretas y medibles. Están alineados con el sistema desplegado: k6 para rendimiento y concurrencia, JWT/roles para seguridad, Clean Architecture para mantenibilidad, Redis/Nginx para carga y escalado, y PostgreSQL + backups para integridad y recuperación.

Los umbrales (3 s, 99 %, 50–500 VU) son objetivos iniciales; deben contrastarse con los resultados reales de las pruebas en el entorno de evaluación.