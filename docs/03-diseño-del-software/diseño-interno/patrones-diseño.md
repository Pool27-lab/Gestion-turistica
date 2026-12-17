Patrones de diseño
Objetivo
Documentar los patrones de diseño aplicados en el backend del Sistema Integral de Gestión Turística de Huamanga, indicando dónde se utilizan, qué problemas resuelven y con qué tecnologías se implementan, para mantener una estructura uniforme y facilitar el desarrollo y mantenimiento del sistema.
Contexto
- Estilo: Monolito modular (Node.js + Express).
- Enfoque interno: Clean Architecture.
- Base de datos: PostgreSQL.
- Caché: Redis (opcional).
- Integración externa: API de mapas y geolocalización (proveedor por seleccionar).
- Base arquitectónica: Diagrama de componentes (C4 nivel 3).
Patrones aplicados
Patrón	Dónde se usa	Problema que resuelve	Se implementa con	Archivos en el código
Adapter	Servicios Turísticos → API de mapas	El proveedor de mapas tiene su propia API y estructura de datos.	API REST mediante Axios o Fetch.	mapa-port.ts, mapa.adapter.ts
Repository	Módulos del sistema → Base de datos	Las reglas de negocio no deben depender directamente de consultas SQL.	PostgreSQL mediante pg u ORM.	servicio-repository.ts, postgres-servicio.repository.ts
Decorator	Consulta de atractivos y servicios turísticos → Caché	Evitar consultas repetitivas a PostgreSQL y mejorar los tiempos de respuesta.	Redis.	cached-servicio.repository.ts

Nota: Los patrones Adapter y Repository forman parte del diseño propuesto. El Decorator se contempla para cuando se habilite la caché con Redis. El proveedor de mapas todavía debe seleccionarse.
Cómo funciona cada patrón
Patrón	En pocas palabras
Adapter	Traduce: el sistema solicita obtenerUbicacion() y el adaptador convierte esa solicitud en una petición a la API del proveedor de mapas.
Repository	El negocio solicita guardar(servicio) o buscarPorId(id); el repositorio se encarga de realizar las consultas correspondientes en PostgreSQL.
Decorator	Primero busca la información en Redis; si no existe, consulta PostgreSQL, devuelve el resultado y lo almacena en caché para futuras consultas.

Beneficio
- Cambiar el proveedor de mapas no requiere modificar las reglas de negocio del sistema, únicamente el adaptador correspondiente.
- Cambiar la tecnología de persistencia afecta principalmente a la implementación de los repositorios.
- Incorporar o retirar Redis permite gestionar la caché sin modificar los casos de uso.
- La separación de responsabilidades facilita el mantenimiento, las pruebas y la evolución de los módulos.
Patrones previstos para siguientes iteraciones
Patrón	Dónde se aplicaría	Cuándo
Observer	Gestión de eventos → Notificaciones	Cuando se implemente el envío de notificaciones sobre eventos turísticos y festividades.
Factory	Servicios Turísticos → Creación de servicios	Si la creación de diferentes categorías de servicios requiere procesos de inicialización más complejos.
Facade	Comunicación entre módulos	Cuando los módulos necesiten una única interfaz para coordinar operaciones de otros módulos.