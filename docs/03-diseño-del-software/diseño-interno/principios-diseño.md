Principios de diseño (SOLID)
Objetivo
Documentar cómo se aplican los principios SOLID en el backend del Sistema Integral de Gestión Turística de Huamanga, organizado con Clean Architecture, para que cada módulo se desarrolle de manera uniforme, facilite el mantenimiento y evite que las reglas de negocio dependan directamente de la tecnología.

Contexto
- Estilo: monolito modular (Node.js + Express).
- Enfoque interno: Clean Architecture (presentación, aplicación, dominio e infraestructura).
- Módulo de referencia: Servicios Turísticos, porque permite gestionar la información de los establecimientos y sus servicios, integrando reglas de negocio y persistencia de datos.
- Base de datos: PostgreSQL.
- Integraciones externas: servicios de mapas y geolocalización, mediante adaptadores cuando se defina el proveedor.

SOLID en el módulo Servicios Turísticos
Principio	Aplicación en el módulo	Clases o componentes
S – Responsabilidad única (SRP)	Cada clase tiene una función específica. El controlador recibe solicitudes, el caso de uso coordina el registro y el repositorio gestiona la persistencia.	ServicioTuristicoController, RegistrarServicioUseCase, PostgresServicioRepository.
O – Abierto/cerrado (OCP)	Se pueden incorporar nuevas implementaciones de repositorios o proveedores externos sin modificar las reglas de negocio del caso de uso.	ServicioRepository, PostgresServicioRepository, futuros adaptadores.
L – Sustitución de Liskov (LSP)	Cualquier implementación de ServicioRepository puede sustituir a otra, siempre que respete el contrato definido por la interfaz.	ServicioRepository, PostgresServicioRepository.
I – Segregación de interfaces (ISP)	Se definen interfaces específicas según las operaciones que necesita cada responsabilidad, evitando interfaces demasiado grandes.	ServicioRepository, EstablecimientoRepository.
D – Inversión de dependencias (DIP)	El caso de uso depende de interfaces y no directamente de PostgreSQL ni de sus detalles de implementación.	RegistrarServicioUseCase, ServicioRepository, EstablecimientoRepository.

Funcionamiento de los principios
1. SRP – Responsabilidad única

ServicioTuristicoController gestiona las solicitudes HTTP; RegistrarServicioUseCase ejecuta el proceso de registro; y PostgresServicioRepository almacena los datos en PostgreSQL.

2. OCP – Abierto/cerrado

Si posteriormente se utiliza otra tecnología de persistencia, se puede crear una nueva implementación de ServicioRepository sin modificar la lógica del caso de uso.

3. LSP – Sustitución de Liskov

Una implementación alternativa de ServicioRepository debe poder reemplazar a PostgresServicioRepository sin alterar el comportamiento esperado del módulo.

4. ISP – Segregación de interfaces

Se separan las operaciones de servicios turísticos y establecimientos mediante interfaces específicas, evitando que una clase implemente métodos que no necesita.

5. DIP – Inversión de dependencias

RegistrarServicioUseCase recibe las interfaces de los repositorios mediante inyección de dependencias. De esta manera, no conoce directamente cómo se almacenan los datos.
Beneficios de aplicar SOLID
- Facilita el mantenimiento y la modificación del backend.
- Permite incorporar nuevas funcionalidades sin alterar las reglas existentes.
- Reduce el acoplamiento entre las capas del sistema.
- Facilita las pruebas unitarias mediante implementaciones simuladas.
- Permite cambiar tecnologías de infraestructura sin afectar el dominio.
Diagrama de principios SOLID

![diagramaSOLID](../../../img/SOLID.png) 

1. Aplicación detallada de SOLID en el módulo Servicios Turísticos
Principio	Dónde se aplica (capa)	Cómo se cumple en el sistema turístico	Archivos
S · Responsabilidad única	Todas las capas	Cada clase tiene una sola tarea: el controlador recibe solicitudes HTTP, el caso de uso coordina el registro, la entidad aplica las reglas del servicio y el repositorio guarda los datos en PostgreSQL.	servicio-turistico.controller.ts, registrar-servicio.use-case.ts, servicio-turistico.ts, postgres-servicio.repository.ts
O · Abierto/cerrado	Infraestructura	Se pueden incorporar nuevas implementaciones de persistencia o proveedores de mapas mediante adaptadores, sin modificar las reglas de negocio del caso de uso.	postgres-servicio.repository.ts, mapa.adapter.ts
L · Sustitución de Liskov	Infraestructura	Cualquier implementación de ServicioRepository puede reemplazar a otra, siempre que respete las operaciones y el comportamiento definido por la interfaz.	servicio-repository.ts, postgres-servicio.repository.ts
I · Segregación de interfaces	Dominio	Cada interfaz contiene únicamente las operaciones necesarias: ServicioRepository gestiona servicios y EstablecimientoRepository consulta y verifica establecimientos.	servicio-repository.ts, establecimiento-repository.ts
D · Inversión de dependencias	Aplicación	El caso de uso recibe las interfaces de los repositorios y no depende directamente de PostgreSQL. Las implementaciones se conectan mediante inyección de dependencias.	registrar-servicio.use-case.ts, servicios-turisticos.module.ts

2. Qué pasaría sin SOLID en el sistema turístico
Situación real	Sin SOLID	Con SOLID
Se cambia PostgreSQL por otra base de datos	Se modifica la lógica del registro de servicios.	Se crea otra implementación del repositorio.
Se cambia el proveedor de mapas	Se modifica el código que utiliza directamente el proveedor.	Se reemplaza o crea un nuevo adaptador.
Se quiere probar el registro de servicios	Se necesita conectar con PostgreSQL y otros servicios reales.	Se utilizan repositorios simulados en memoria.
Cambia una regla de validación del servicio	Hay que buscarla entre controladores y servicios.	Se modifica la entidad o regla correspondiente del dominio.
Se agrega una nueva categoría turística	Se modifican varias partes del código si las categorías están acopladas.	Se amplía el modelo respetando las reglas existentes.

3. Relación con Clean Architecture y los patrones de diseño
Principio	Cómo se relaciona con el proyecto
Responsabilidad única	Clean Architecture separa las responsabilidades en presentación, aplicación, dominio e infraestructura.
Abierto/cerrado y Liskov	El patrón Adapter permite incorporar o sustituir proveedores externos, respetando los contratos definidos.
Segregación de interfaces	Los puertos del dominio (ServicioRepository y EstablecimientoRepository) contienen operaciones específicas.
Inversión de dependencias	Los patrones Repository e inyección de dependencias permiten que los casos de uso dependan de abstracciones y no de tecnologías concretas.