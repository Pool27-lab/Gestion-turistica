Decisiones Arquitectónicas
Sistema Integral de Gestión Turística de Huamanga
1. Introducción
Este documento registra las decisiones arquitectónicas adoptadas e implementadas para el Sistema Integral de Gestión Turística de Huamanga. Justifica la organización de componentes, el stack tecnológico y los mecanismos de calidad, con base en requisitos funcionales, atributos de calidad, restricciones y drivers.

El contexto de uso incluye picos de demanda en Semana Santa y carnavales de Huamanga.

2. DA-DEC01 — Arquitectura en tres capas
Contexto: el sistema atiende a visitantes, prestadores y administradores, y gestiona establecimientos, servicios, atractivos, eventos y rutas.

Decisión: adoptar arquitectura en tres capas:

Presentación
Lógica de negocio
Acceso a datos
Alternativa descartada: aplicación sin separación explícita de responsabilidades.

Justificación: permite desarrollar, probar y mantener cada capa de forma diferenciada y reduce el acoplamiento negocio–persistencia.

Ventajas: organización clara, pruebas por capa, menor impacto de cambios.
Limitaciones: exige contratos claros entre capas (API, DTOs, repositorios).

Implementación: frontend React | backend Express | repositorios + PostgreSQL.

3. DA-DEC02 — Separación frontend / backend y módulos de negocio
Contexto: distintos tipos de usuario y dominios funcionales (usuarios, establecimientos, atractivos, etc.).

Decisión:

Separar la aplicación web del backend API.
Organizar el backend como monolito modular (un despliegue, varios módulos).
Dentro de cada módulo, aplicar Clean Architecture (dominio, aplicacion, infraestructura, presentacion).
Alternativa descartada: monolito sin límites de módulo o frontend y backend en un solo proyecto acoplado.

Tecnologías:

Frontend: React + TypeScript + Vite
Backend: Node.js + Express + TypeScript
BD: PostgreSQL
Ventajas: evolución independiente del frontend y del backend; módulos con límites claros.
Limitaciones: hay que definir bien rutas API y contratos JSON.

Evidencia: estructura real de src/features/* y backend/modules/*.

4. DA-DEC03 — Control de acceso basado en roles
Contexto: visitante, prestador y administrador tienen permisos distintos.

Decisión: autenticación con JWT y autorización por roles, aplicada con middlewares antes de las operaciones restringidas.

Roles:

Rol	Permisos principales
Visitante	Consulta de información publicada (sin login)
Prestador	Registro/actualización de sus servicios y establecimientos autorizados
Administrador	Gestión de usuarios y de todos los contenidos turísticos
Alternativa descartada: acceso sin diferenciación de permisos.

Ventajas: protege operaciones administrativas y de gestión.
Consecuencia: pruebas de seguridad por rol (401/403).

Evidencia: auth.middleware, rol.middleware, módulo usuarios.

5. DA-DEC04 — Persistencia centralizada en PostgreSQL
Contexto: se debe conservar información de usuarios, establecimientos, servicios, atractivos, eventos y rutas.

Decisión: usar PostgreSQL y una capa de repositorios por módulo que centralice altas, consultas, actualizaciones y bajas.

Alternativa descartada: archivos independientes o almacenes no relacionales como única persistencia.

Ventajas: relaciones, integridad, consultas consistentes.
Limitaciones: requiere buen modelo de datos y política de respaldos.

Evidencia: backend/database/schema.sql y scripts de datos; repositorios en infraestructura/.

6. DA-DEC05 — Caché con Redis
Contexto: muchas lecturas repetidas de listados y detalles (atractivos, servicios, eventos, rutas), especialmente en festividades.

Decisión: incorporar Redis para cachear resultados de consulta frecuente e invalidar al modificar datos.

Alternativa descartada: todas las lecturas siempre contra PostgreSQL.

Ventajas: menos carga en BD y mejores tiempos de respuesta.
Limitaciones: hay que definir claves, TTL e invalidación.

Evidencia: decisión de arquitectura y atributo de rendimiento (AC01/AC02); patrón Decorator sobre repositorios de lectura.

7. DA-DEC06 — Balanceo de carga con Nginx
Contexto: múltiples solicitudes simultáneas en temporada alta.

Decisión: usar Nginx para distribuir tráfico entre varias instancias del backend.

Alternativa descartada: una sola instancia de backend para toda la carga.

Ventajas: escalado horizontal y menor dependencia de un único proceso.
Limitaciones: configuración del balanceador y supervisión de instancias.

Evidencia: arquitectura de despliegue documentada; API stateless (JWT) compatible con múltiples nodos.

8. DA-DEC07 — Disponibilidad y recuperación
Contexto: la plataforma debe seguir disponible y no perder información ante fallos.

Decisión:

Supervisión y reinicio de instancias del backend
Gestión de errores en la API
Respaldos periódicos de PostgreSQL y pruebas de restauración
Alternativa descartada: operar sin procedimientos de backup ni recuperación.

Ventajas: menor impacto de incidentes y recuperación de datos.
Limitaciones: los backups deben ejecutarse y verificarse de forma periódica.

9. DA-DEC08 — Interfaz web adaptable (responsive)
Contexto: los visitantes consultan desde móvil, tablet y escritorio.

Decisión: desarrollar una SPA responsive con React + TypeScript, organizada por features (admin, prestador, atractivos, hoteles, eventos, rutas, etc.) e integración de mapa (MapaRuta).

Alternativa descartada: interfaz solo para escritorio.

Ventajas: mejor experiencia en distintos dispositivos; componentes reutilizables.
Limitaciones: pruebas de usabilidad y de visualización en varios tamaños de pantalla.

Evidencia: estructura src/features/* y componente de mapa.

10. Stack tecnológico implementado
Componente	Tecnología	Responsabilidad
Frontend	React + TypeScript + Vite	Interfaz web (visitante, prestador, admin)
Backend	Node.js + Express + TypeScript	API REST, reglas de negocio, permisos
Base de datos	PostgreSQL	Persistencia
Caché	Redis	Lecturas frecuentes
Balanceador	Nginx	Distribución entre instancias
Pruebas de carga	k6	Rendimiento y concurrencia (tests/k6/)
Autenticación	JWT + middlewares	Login y control de roles
Aspectos operativos a mantener documentados:

Proveedor concreto de mapas (integrado vía MapaRuta)
Entorno de despliegue (servidor, contenedores, etc.)
TTL e invalidación de caché Redis
Frecuencia y procedimiento de backups de PostgreSQL
11. Conclusión
Las decisiones adoptadas —tres capas, monolito modular con Clean Architecture, JWT por roles, PostgreSQL, Redis, Nginx y SPA React— responden de forma coherente a los drivers de rendimiento, seguridad, escalabilidad y mantenibilidad.

La validación se realiza con pruebas funcionales, de autorización, de usabilidad y de carga (k6), de modo que la arquitectura no solo está diseñada, sino verificable sobre el sistema desplegado.