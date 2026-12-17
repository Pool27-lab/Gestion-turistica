Requisitos Funcionales
Sistema Integral de Gestión Turística de Huamanga
Los requisitos funcionales describen las operaciones que el sistema debe proporcionar para satisfacer las necesidades de visitantes, prestadores turísticos y administradores. Cada requisito tiene un identificador único y se relaciona con una o más historias de usuario.

La implementación real del sistema cubre consulta pública, gestión por prestadores, administración de contenidos y usuarios, autenticación por roles y visualización geográfica.

1. Consulta de atractivos turísticos
RF01 — Visualizar atractivos turísticos
El sistema deberá permitir al visitante visualizar los atractivos turísticos publicados en la plataforma.

Historia relacionada: HU01.

RF02 — Consultar información de atractivos turísticos
El sistema deberá mostrar, para cada atractivo, al menos: nombre, descripción, categoría, ubicación e imágenes disponibles.

Historia relacionada: HU01.

RF03 — Consultar detalle de un atractivo turístico
El sistema deberá permitir seleccionar un atractivo y mostrar su información detallada.

Historia relacionada: HU01.

2. Búsqueda de servicios turísticos
RF04 — Buscar servicios turísticos
El sistema deberá permitir buscar establecimientos y servicios por nombre o palabras relacionadas.

Historia relacionada: HU02.

RF05 — Filtrar servicios por categoría
El sistema deberá permitir filtrar por categoría (hoteles, restaurantes, agencias de turismo, transporte y otras registradas).

Historia relacionada: HU02.

RF06 — Visualizar resultados de búsqueda
El sistema deberá mostrar los resultados coincidentes con nombre, categoría, dirección e imagen disponible.

Historia relacionada: HU02.

RF07 — Informar búsqueda sin coincidencias
El sistema deberá mostrar un mensaje informativo cuando no existan resultados para los criterios seleccionados.

Historia relacionada: HU02.

3. Consulta de eventos y festividades
RF08 — Visualizar eventos y festividades
El sistema deberá permitir consultar los eventos y festividades de Huamanga que estén publicados.

Historia relacionada: HU03.

RF09 — Consultar detalle de eventos
El sistema deberá mostrar nombre, descripción, fecha, horario, ubicación e imágenes disponibles de cada evento.

Historia relacionada: HU03.

RF10 — Consultar eventos por fecha
El sistema deberá permitir consultar eventos según una fecha o periodo seleccionado.

Historia relacionada: HU03.

RF11 — Diferenciar eventos próximos y finalizados
El sistema deberá identificar, a partir de las fechas registradas, los eventos próximos y los ya finalizados.

Historia relacionada: HU03.

4. Consulta de rutas turísticas
RF12 — Visualizar rutas turísticas
El sistema deberá permitir consultar las rutas turísticas publicadas.

Historia relacionada: HU04.

RF13 — Consultar detalle de rutas
El sistema deberá mostrar nombre, descripción, recorrido y puntos de interés de cada ruta.

Historia relacionada: HU04.

RF14 — Visualizar puntos de interés de una ruta
El sistema deberá permitir identificar los atractivos y lugares incluidos en la ruta seleccionada.

Historia relacionada: HU04.

5. Consulta de información de servicios / establecimientos
RF15 — Visualizar detalle de establecimientos
El sistema deberá permitir consultar el detalle de un establecimiento: nombre, categoría, descripción, dirección y datos de contacto.

Historia relacionada: HU05.

RF16 — Consultar horarios de atención
El sistema deberá mostrar los horarios de atención cuando estén registrados.

Historia relacionada: HU05.

RF17 — Consultar ubicación de establecimientos
El sistema deberá mostrar la dirección y, cuando existan, las coordenadas geográficas del establecimiento.

Historia relacionada: HU05.

RF18 — Consultar medios de contacto
El sistema deberá mostrar teléfonos, enlaces u otros medios de contacto registrados.

Historia relacionada: HU05.

6. Registro y actualización de servicios (Prestador)
RF19 — Registrar servicios / establecimientos
El sistema deberá permitir al prestador autenticado y autorizado registrar un establecimiento o servicio mediante un formulario.

Historia relacionada: HU06.

RF20 — Validar información de registro
El sistema deberá validar campos obligatorios y formatos antes de guardar.

Historia relacionada: HU06.

RF21 — Adjuntar imágenes
El sistema deberá permitir incorporar imágenes del establecimiento o servicio, respetando formatos y límites de archivo.

Historia relacionada: HU06.

RF22 — Consultar servicios del prestador
El sistema deberá permitir al prestador ver los establecimientos y servicios que tiene registrados o autorizados.

Historia relacionada: HU07.

RF23 — Actualizar servicios del prestador
El sistema deberá permitir modificar la información de los servicios asignados al prestador autenticado.

Historia relacionada: HU07.

RF24 — Validar permisos de actualización
El sistema deberá verificar la autorización del prestador sobre el servicio antes de guardar cambios.

Historia relacionada: HU07.

7. Administración de establecimientos
RF25 — Registrar establecimientos
El administrador podrá registrar establecimientos con datos generales, categoría, ubicación y contacto.

Historia relacionada: HU08.

RF26 — Consultar establecimientos
El administrador podrá listar y consultar los establecimientos registrados.

Historia relacionada: HU08.

RF27 — Modificar establecimientos
El administrador podrá actualizar la información de los establecimientos.

Historia relacionada: HU08.

RF28 — Gestionar publicación de establecimientos
El administrador podrá activar o desactivar la visibilidad pública de un establecimiento.

Historia relacionada: HU08.

8. Administración de usuarios
RF29 — Registrar usuarios
El sistema permitirá registrar usuarios con acceso a funciones de prestador o administrador.

Historia relacionada: HU09.

RF30 — Consultar usuarios
El administrador podrá listar y consultar los usuarios registrados.

Historia relacionada: HU09.

RF31 — Modificar usuarios
El administrador podrá actualizar los datos de los usuarios.

Historia relacionada: HU09.

RF32 — Asignar roles y permisos
El administrador podrá asignar y modificar roles (prestador, administrador).

Historia relacionada: HU09.

RF33 — Gestionar estado de cuentas
El administrador podrá habilitar o deshabilitar cuentas de usuario.

Historia relacionada: HU09.

9. Administración de atractivos turísticos
RF34 — Registrar atractivos
El administrador podrá registrar atractivos con nombre, descripción, categoría, ubicación e imágenes.

Historia relacionada: HU10.

RF35 — Consultar atractivos
El administrador podrá listar y consultar los atractivos almacenados.

Historia relacionada: HU10.

RF36 — Modificar atractivos
El administrador podrá actualizar la información de los atractivos.

Historia relacionada: HU10.

RF37 — Gestionar publicación de atractivos
El administrador podrá controlar qué atractivos son visibles para los visitantes.

Historia relacionada: HU10.

10. Administración de eventos y festividades
RF38 — Registrar eventos
El administrador podrá registrar eventos con nombre, descripción, fecha, horario y ubicación.

Historia relacionada: HU11.

RF39 — Consultar eventos
El administrador podrá listar y consultar los eventos almacenados.

Historia relacionada: HU11.

RF40 — Modificar eventos
El administrador podrá actualizar la información de los eventos.

Historia relacionada: HU11.

RF41 — Gestionar publicación de eventos
El administrador podrá controlar la visibilidad pública de los eventos.

Historia relacionada: HU11.

11. Administración de rutas turísticas
RF42 — Registrar rutas
El administrador podrá registrar rutas con nombre, descripción y puntos de interés.

Historia relacionada: HU12.

RF43 — Consultar rutas
El administrador podrá listar y consultar las rutas almacenadas.

Historia relacionada: HU12.

RF44 — Modificar rutas
El administrador podrá actualizar la información de las rutas.

Historia relacionada: HU12.

RF45 — Gestionar puntos de interés de rutas
El administrador podrá agregar, modificar, eliminar y ordenar los puntos de interés de una ruta.

Historia relacionada: HU12.

RF46 — Gestionar publicación de rutas
El administrador podrá controlar la visibilidad pública de las rutas.

Historia relacionada: HU12.

12. Autenticación y control de acceso
RF47 — Iniciar sesión
El sistema permitirá a los usuarios registrados autenticarse con sus credenciales y obtener acceso a las funciones privadas (JWT).

Historias relacionadas: HU06, HU07, HU09.

RF48 — Cerrar sesión
El sistema permitirá finalizar la sesión de forma segura.

Historias relacionadas: HU06, HU07, HU09.

RF49 — Control de acceso por roles
El sistema restringirá las operaciones administrativas y de gestión según el rol del usuario autenticado (middleware de autenticación y de roles).

Historias relacionadas: HU06, HU07, HU09.

13. Visualización geográfica
RF50 — Mapa de establecimientos
El sistema permitirá visualizar en un mapa interactivo la ubicación de los establecimientos publicados.

Historia relacionada: HU05.

RF51 — Mapa de atractivos
El sistema permitirá visualizar en un mapa la ubicación de los atractivos publicados.

Historia relacionada: HU01.

RF52 — Puntos de interés cercanos
El sistema permitirá identificar establecimientos y atractivos cercanos a una ubicación seleccionada, cuando existan coordenadas suficientes.

Historias relacionadas: HU01, HU05.

Matriz de trazabilidad HU ↔ RF
Historia de usuario	Requisitos funcionales
HU01 — Consultar atractivos	RF01, RF02, RF03, RF51, RF52
HU02 — Buscar servicios	RF04, RF05, RF06, RF07
HU03 — Consultar eventos	RF08, RF09, RF10, RF11
HU04 — Consultar rutas	RF12, RF13, RF14
HU05 — Detalle de servicio	RF15, RF16, RF17, RF18, RF50, RF52
HU06 — Registrar servicios	RF19, RF20, RF21, RF47, RF48, RF49
HU07 — Actualizar servicios	RF22, RF23, RF24, RF47, RF48, RF49
HU08 — Administrar establecimientos	RF25, RF26, RF27, RF28
HU09 — Administrar usuarios	RF29, RF30, RF31, RF32, RF33, RF47, RF48, RF49
HU10 — Administrar atractivos	RF34, RF35, RF36, RF37
HU11 — Administrar eventos	RF38, RF39, RF40, RF41
HU12 — Administrar rutas	RF42, RF43, RF44, RF45, RF46
Consideraciones generales
Los visitantes consultan solo información publicada, sin autenticación.
Los prestadores deben autenticarse y solo gestionan lo autorizado.
El administrador gestiona usuarios y todos los contenidos turísticos.
Los mapas dependen de la existencia de coordenadas y del servicio cartográfico integrado (MapaRuta).
Fuera de alcance inicial: reservas, pagos electrónicos, calificaciones y comentarios.
Los requisitos se validan en diseño, implementación y pruebas (funcionales, de seguridad y de carga).