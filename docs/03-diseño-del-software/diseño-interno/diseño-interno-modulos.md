DISEÑO INTERNO DE MÓDULOS
Proyecto: Sistema Integral de Gestión Turística de Huamanga
Backend: Node.js + TypeScript + Express
Módulo de referencia: Servicios Turísticos
Enfoque arquitectónico: Clean Architecture dentro de un monolito modular
Nivel C4: 4 – Código
Versión: 1.0
1. Propósito
Este documento describe cómo se organiza internamente el código del módulo Servicios Turísticos del Sistema Integral de Gestión Turística de Huamanga.

Tiene tres objetivos principales:
- Establecer una estructura organizada para los archivos y componentes del módulo.
- Separar las reglas de negocio de las tecnologías utilizadas.
- Facilitar el mantenimiento y la comprensión del código por parte del equipo de desarrollo.
El módulo seleccionado permite que los prestadores turísticos registren y actualicen información de sus establecimientos y servicios, mientras que los administradores pueden gestionar dicha información y los visitantes pueden consultarla desde la plataforma.
2. Estructura de carpetas
El módulo Servicios Turísticos se organizará de la siguiente manera:
src/
└── modules/
    └── servicios-turisticos/
        ├── dominio/
        │   ├── servicio-turistico.ts
        │   ├── categoria-servicio.ts
        │   ├── estado-publicacion.ts
        │   ├── servicio-repository.ts
        │   └── establecimiento-repository.ts
        │
        ├── aplicacion/
        │   ├── registrar-servicio.use-case.ts
        │   ├── registrar-servicio.command.ts
        │   └── actualizar-servicio.use-case.ts
        │
        ├── infraestructura/
        │   ├── postgres-servicio.repository.ts
        │   └── postgres-establecimiento.repository.ts
        │
        ├── presentacion/
        │   ├── servicio.controller.ts
        │   └── servicios.routes.ts
        │
        ├── servicios-turisticos.module.ts
        └── index.ts

Responsabilidad de los archivos
Archivo	Capa	Responsabilidad	Importa de
servicio-turistico.ts	Dominio	Representar un servicio turístico y sus reglas de negocio.	Solo dominio
categoria-servicio.ts	Dominio	Definir categorías como alojamiento, restaurante, transporte y agencia turística.	Nada
estado-publicacion.ts	Dominio	Definir los estados de publicación del servicio.	Nada
servicio-repository.ts	Dominio	Declarar las operaciones necesarias para guardar y consultar servicios.	Dominio
establecimiento-repository.ts	Dominio	Declarar las operaciones para consultar establecimientos y verificar su propietario.	Dominio
registrar-servicio.use-case.ts	Aplicación	Coordinar el proceso de registro de un servicio turístico.	Dominio
registrar-servicio.command.ts	Aplicación	Contener los datos de entrada del registro.	Nada
actualizar-servicio.use-case.ts	Aplicación	Coordinar la actualización de la información de un servicio.	Dominio
postgres-servicio.repository.ts	Infraestructura	Implementar la persistencia de servicios utilizando PostgreSQL.	Dominio y driver de BD
postgres-establecimiento.repository.ts	Infraestructura	Consultar establecimientos en PostgreSQL.	Dominio y driver de BD
servicio.controller.ts	Presentación	Recibir solicitudes HTTP, invocar los casos de uso y responder.	Aplicación
servicios.routes.ts	Presentación	Definir las rutas del módulo en Express.	Presentación
servicios-turisticos.module.ts	Composición	Crear e inyectar las dependencias del módulo.	Todas las capas
index.ts	Composición	Exponer la API pública del módulo.	Módulo

3. Capas del módulo y regla de dependencia
El módulo utiliza Clean Architecture para separar las responsabilidades internas. Cada capa cumple una función específica y mantiene las dependencias orientadas hacia el dominio.
3.1 Diagrama de paquetes del módulo Servicios Turísticos

![diagramapaquetes](../../../img/diagrama-paquete.png) 

3.2 Regla de dependencia
La regla principal establece que las dependencias deben dirigirse hacia el dominio. Esto significa que las reglas de negocio no deben depender de tecnologías externas como Express o PostgreSQL.
Capa	Contiene	Responsabilidad	Puede depender de	No puede depender de
Dominio	Entidades, enumeraciones e interfaces.	Definir las reglas de negocio de los servicios turísticos.	Nada externo.	Aplicación, infraestructura, presentación y tecnologías externas.
Aplicación	Casos de uso y comandos.	Coordinar los procesos de registro y actualización.	Dominio.	Infraestructura, presentación y Express.
Infraestructura	Repositorios concretos.	Implementar la persistencia utilizando PostgreSQL.	Dominio y librerías externas.	Aplicación y presentación.
Presentación	Controladores y rutas.	Recibir solicitudes HTTP y ejecutar los casos de uso.	Aplicación.	Infraestructura y base de datos directamente.
Composición	servicios-turisticos.module.ts	Crear las implementaciones concretas e inyectar dependencias.	Todas las capas.	—

Regla importante: el dominio no debe conocer Express, PostgreSQL ni los detalles de implementación de los repositorios. De esta manera, se pueden cambiar las tecnologías sin modificar las reglas principales del negocio.
4. Diagrama de clases
El diagrama de clases representa los componentes principales del módulo Servicios Turísticos, mostrando sus atributos, operaciones y relaciones.

En este diseño se consideran las siguientes clases e interfaces:
- ServicioTuristico: representa un servicio turístico registrado en la plataforma.
- CategoriaServicio: define el tipo de servicio, como alojamiento, restaurante, transporte o agencia turística.
- EstadoPublicacion: representa el estado de publicación del servicio.
- RegistrarServicioUseCase: coordina el registro de un nuevo servicio.
- ServicioRepository: define las operaciones de persistencia que necesita el módulo.
- EstablecimientoRepository: permite consultar establecimientos y verificar que pertenezcan al prestador.
- ServicioController: recibe las solicitudes HTTP y se comunica con el caso de uso.
- PostgresServicioRepository: implementa las operaciones de persistencia mediante PostgreSQL.
4.1 Diagrama de clases del módulo Servicios Turísticos

![diagramaclases](../../../img/diagrama_clases_turismo.png) 

4.2 Notación UML utilizada
Símbolo	Significado	Ejemplo en el diagrama
Línea continua con flecha abierta	Asociación: una clase mantiene una referencia a otra.	RegistrarServicioUseCase → ServicioRepository
Línea discontinua con flecha abierta	Dependencia: una clase utiliza temporalmente otra.	ServicioController → RegistrarServicioCommand
Línea discontinua con triángulo hueco	Realización: una clase implementa una interfaz.	PostgresServicioRepository → ServicioRepository
Nombre en cursiva o «interface»	Representa una interfaz o contrato.	ServicioRepository
- / +	Indica atributos privados y métodos públicos.	- estado, + registrar()

5. Flujo de ejecución: registrar un servicio turístico
El proceso comienza cuando un prestador turístico registra un nuevo servicio desde la plataforma web.

El sistema recibe los datos, verifica que el establecimiento pertenezca al prestador autenticado, valida la información y finalmente almacena el servicio en PostgreSQL.
5.1 Diagrama de secuencia de registrar un servicio turístico

![diagramasecuencia](../../../img/diagrama_secuencia_turismo.png) 

5.2 Descripción del flujo de ejecución
Paso	Origen → destino	Acción	Capa
1	Prestador → ServicioController	Envía una solicitud POST /api/v1/servicios con los datos del servicio y su token de autenticación.	Presentación
2	ServicioController → RegistrarServicioUseCase	Construye el comando con los datos recibidos y el identificador del prestador autenticado.	Presentación → Aplicación
3	RegistrarServicioUseCase → EstablecimientoRepository	Verifica que el establecimiento exista y pertenezca al prestador.	Aplicación → Dominio
4	RegistrarServicioUseCase → ServicioTuristico	Crea la entidad y valida los datos requeridos del servicio.	Aplicación → Dominio
5	RegistrarServicioUseCase → ServicioRepository	Solicita guardar el nuevo servicio.	Aplicación → Dominio
6	PostgresServicioRepository → PostgreSQL	Ejecuta la operación INSERT para almacenar el servicio turístico.	Infraestructura → BD
7	PostgreSQL → PostgresServicioRepository	Confirma el almacenamiento del registro.	BD → Infraestructura
8	ServicioController → Prestador	Devuelve una respuesta HTTP 201 Created con el identificador del servicio registrado.	Presentación

Flujo alternativo: si el establecimiento no pertenece al prestador autenticado o los datos no cumplen las reglas de validación, el sistema rechaza el registro y devuelve el error correspondiente, sin guardar el servicio.