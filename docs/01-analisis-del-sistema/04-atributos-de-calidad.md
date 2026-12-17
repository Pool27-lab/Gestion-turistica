Atributos de Calidad
Sistema Integral de Gestión Turística de Huamanga
Los atributos de calidad definen las características no funcionales que el sistema debe cumplir para operar de forma eficiente, segura y confiable. Orientan las decisiones arquitectónicas y se verifican mediante pruebas técnicas.

Dado que la plataforma atiende a visitantes durante festividades de alta concurrencia en Huamanga (Semana Santa, carnavales), se priorizan rendimiento, concurrencia, disponibilidad y escalabilidad.

AC01 — Rendimiento
El sistema deberá responder de forma eficiente a las consultas de atractivos, establecimientos, eventos, rutas y demás información publicada.

Criterios de evaluación:

Al menos el 95 % de las consultas principales responderá en un máximo de 3 segundos bajo las condiciones de carga definidas.
Las búsquedas y listados mantendrán tiempos aceptables al aumentar la concurrencia.
Se identificarán y optimizarán las operaciones con peores tiempos de respuesta.
Soporte en la arquitectura implementada:

Consultas optimizadas a PostgreSQL.
Caché con Redis para lecturas frecuentes.
Frontend en React + Vite (build optimizado).
Pruebas de carga con k6.
AC02 — Concurrencia
El sistema deberá atender a múltiples visitantes, prestadores y administradores de forma simultánea sin errores generalizados ni inconsistencias de datos.

Criterios de evaluación:

Pruebas de carga con 50, 100, 250 y 500 usuarios virtuales.
Mantener los tiempos de respuesta de AC01 durante las pruebas.
No debe haber pérdida, duplicación ni corrupción de datos bajo carga.
El sistema debe seguir respondiendo al incrementar la demanda.
Soporte en la arquitectura implementada:

Backend en Node.js + Express preparado para múltiples instancias.
Nginx como balanceador de carga.
Redis para reducir carga en PostgreSQL.
JWT (sesión sin estado en el servidor) facilita el escalado horizontal.
AC03 — Disponibilidad
El sistema deberá permanecer accesible, especialmente en temporadas de alta demanda turística.

Criterios de evaluación:

Objetivo inicial: 99 % de disponibilidad mensual.
Registro de interrupciones y tiempos de recuperación.
Los componentes principales deben poder recuperarse tras fallos controlados.
Los servicios de consulta deben degradarse de forma controlada si fallan componentes secundarios.
Soporte en la arquitectura implementada:

Balanceador Nginx (evita punto único de fallo del backend).
Supervisión y reinicio de instancias.
Procedimientos de respaldo y restauración de PostgreSQL.
AC04 — Escalabilidad
El sistema deberá poder aumentar su capacidad ante el crecimiento de usuarios y de volumen de datos.

Criterios de evaluación:

Comportamiento estable al subir progresivamente los usuarios concurrentes.
Posibilidad de añadir instancias del backend detrás de Nginx.
Mantener tiempos de respuesta al aumentar recursos.
Evaluar el impacto del crecimiento de establecimientos, atractivos, eventos y rutas.
Soporte en la arquitectura implementada:

Escalado horizontal del backend (varias instancias + Nginx).
Escalado del frontend mediante build estático + CDN (opcional).
Redis y pool de conexiones hacia PostgreSQL.
Diseño modular (monolito modular) que facilita ampliar módulos sin rediseñar todo el sistema.
AC05 — Seguridad
El sistema deberá proteger la información y restringir el acceso según roles.

Criterios de evaluación:

Los visitantes no acceden a funciones administrativas ni de gestión.
Los prestadores solo modifican servicios/establecimientos autorizados.
Credenciales verificadas antes de operaciones privadas (JWT).
Contraseñas almacenadas con mecanismos criptográficos seguros.
Comunicación cliente–servidor por HTTPS en producción.
Validación de entradas para reducir inyecciones y datos inválidos.
Soporte en la arquitectura implementada:

auth.middleware + rol.middleware.
Roles: Visitante (público), Prestador, Administrador.
Autenticación JWT.
Validaciones en backend y restricciones en PostgreSQL.
AC06 — Mantenibilidad
El sistema deberá permitir modificar, corregir y ampliar componentes sin impactos innecesarios en el resto.

Criterios de evaluación:

Cambios en un módulo no rompen funcionalidades no relacionadas.
Código organizado y documentado.
Componentes/módulos probables de forma independiente.
Incorporación de nuevas funcionalidades sin reescribir toda la aplicación.
Soporte en la arquitectura implementada:

Monolito modular con módulos por dominio.
Clean Architecture por módulo (dominio, aplicacion, infraestructura, presentacion).
Principios SOLID y patrones Repository / Adapter.
Separación frontend (React) / backend (Express) / base de datos (PostgreSQL).
AC07 — Usabilidad
La interfaz deberá ser sencilla e intuitiva para que los visitantes encuentren información sin conocimientos técnicos.

Criterios de evaluación:

Las categorías principales (atractivos, hoteles, restaurantes, eventos, rutas, etc.) son localizables desde la interfaz principal.
Búsqueda y filtros son claros y utilizables.
La información de establecimientos y atractivos se presenta de forma ordenada.
La interfaz es responsive (móvil, tablet y escritorio).
Los formularios de prestador y administrador muestran mensajes claros de error y de éxito.
Soporte en la arquitectura implementada:

SPA React + TypeScript con features por dominio.
Componentes reutilizables y navegación por secciones.
Componente de mapa (MapaRuta) para orientación geográfica.
Paneles diferenciados: visitante, prestador (PrestadorDashboard) y administrador (AdminDashboard).
AC08 — Confiabilidad e integridad de los datos
La información almacenada y consultada debe ser consistente, sin registros incompletos, duplicados o modificaciones no autorizadas.

Criterios de evaluación:

Validación de datos antes de persistir.
Respeto de restricciones de base de datos.
Las modificaciones se reflejan correctamente en consultas posteriores.
Relaciones consistentes entre usuarios, establecimientos, servicios, atractivos, eventos y rutas.
Operaciones concurrentes no generan inconsistencias.
Soporte en la arquitectura implementada:

Validaciones en capa de dominio/aplicación.
Restricciones y claves foráneas en PostgreSQL.
Control de permisos antes de escribir.
Scripts SQL de esquema y datos de referencia en backend/database/.
AC09 — Recuperabilidad
El sistema deberá poder recuperar información y restablecer servicios ante fallos.

Criterios de evaluación:

Respaldos periódicos de PostgreSQL.
Pruebas de restauración de respaldos.
Recuperación del servicio tras fallos controlados.
Procedimientos definidos para minimizar pérdida de datos.
Soporte en la arquitectura implementada:

Política de backups de la base de datos.
Posibilidad de reiniciar instancias del backend detrás de Nginx.
Separación de capas que facilita restaurar solo el componente afectado.
Relación de atributos con la arquitectura real
Atributo	Mecanismos implementados / previstos
Rendimiento	Redis, consultas optimizadas, k6, build Vite
Concurrencia	Nginx, múltiples instancias, JWT, Redis
Disponibilidad	Balanceador, supervisión, backups
Escalabilidad	Escalado horizontal backend + CDN frontend
Seguridad	JWT, roles, HTTPS, validaciones
Mantenibilidad	Clean Architecture, módulos, SOLID
Usabilidad	React responsive, features por rol, mapa
Integridad	Validaciones + PostgreSQL + permisos
Recuperabilidad	Backups y procedimientos de restauración
Nota sobre los valores objetivo
Los umbrales (3 s, 99 %, 50–500 VU, etc.) son objetivos iniciales del proyecto. Deben validarse y, si es necesario, ajustarse según los recursos del entorno de despliegue y los resultados reales de las pruebas de carga con k6.