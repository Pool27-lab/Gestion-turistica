Historias de Usuario
Sistema Integral de Gestión Turística de Huamanga
Las historias de usuario describen las necesidades del sistema desde la perspectiva de cada actor. Se utiliza el formato:

Como [actor], quiero [acción], para [beneficio].

Cada historia incluye criterios de aceptación verificables, alineados con las funcionalidades implementadas en la plataforma.

Historias del Visitante
HU01 — Consultar atractivos turísticos
Como visitante,
quiero consultar información sobre los atractivos turísticos de Huamanga,
para conocer los lugares que puedo visitar.

Criterios de aceptación:

Se muestran los atractivos publicados con nombre, descripción, ubicación e imágenes.
El visitante puede abrir el detalle de un atractivo.
La ubicación puede visualizarse en el mapa cuando existan coordenadas.
HU02 — Buscar servicios turísticos
Como visitante,
quiero buscar servicios turísticos disponibles,
para encontrar opciones de alojamiento, restaurantes, agencias y otros servicios.

Criterios de aceptación:

Es posible buscar por nombre o palabras clave.
Es posible filtrar por categoría (hoteles, restaurantes, agencias, etc.).
Se muestran resultados con nombre, categoría, dirección e imagen disponible.
Si no hay coincidencias, se muestra un mensaje informativo claro.
HU03 — Consultar eventos y festividades
Como visitante,
quiero consultar eventos y festividades de Huamanga,
para conocer las actividades turísticas disponibles.

Criterios de aceptación:

Se listan los eventos publicados con nombre, fecha, lugar y descripción.
Es posible consultar el detalle de un evento.
Se pueden filtrar o identificar eventos por fecha o periodo.
Se diferencian visualmente los eventos próximos de los finalizados.
HU04 — Consultar rutas turísticas
Como visitante,
quiero consultar rutas turísticas,
para conocer recorridos y lugares de interés.

Criterios de aceptación:

Se muestran las rutas publicadas con nombre y descripción.
Al seleccionar una ruta se visualizan el recorrido y los puntos de interés.
Los puntos de interés pueden asociarse a atractivos o lugares registrados.
HU05 — Consultar información detallada de un servicio
Como visitante,
quiero visualizar la información detallada de un servicio o establecimiento turístico,
para conocer sus características, ubicación y datos de contacto.

Criterios de aceptación:

Se muestra nombre, categoría, descripción, dirección y medios de contacto.
Se muestran horarios de atención cuando estén registrados.
La ubicación puede visualizarse en el mapa.
Se presenta información de contacto (teléfono, enlaces u otros datos disponibles).
Historias del Prestador turístico
HU06 — Registrar información de servicios
Como prestador turístico,
quiero registrar la información de mi establecimiento o servicio turístico,
para publicarlo en la plataforma.

Criterios de aceptación:

El prestador debe estar autenticado.
El formulario valida los campos obligatorios antes de guardar.
Es posible asociar el servicio a un establecimiento autorizado.
Es posible adjuntar imágenes respetando formatos y límites definidos.
Solo se registran servicios vinculados al prestador autenticado.
HU07 — Actualizar información de servicios
Como prestador turístico,
quiero actualizar la información de mi servicio turístico,
para mantener sus datos al día.

Criterios de aceptación:

El prestador solo puede modificar los servicios que tiene autorizados.
El sistema verifica permisos antes de guardar los cambios.
Los campos se validan de la misma forma que en el registro.
Tras la actualización, los cambios se reflejan en las consultas (según reglas de publicación).
Historias del Administrador
HU08 — Administrar establecimientos turísticos
Como administrador,
quiero gestionar la información de los establecimientos turísticos,
para mantener actualizada la información de la plataforma.

Criterios de aceptación:

Puede registrar, consultar y modificar establecimientos.
Puede controlar el estado de publicación (visible / no visible para el visitante).
Los datos incluyen categoría, ubicación y medios de contacto.
HU09 — Administrar usuarios
Como administrador,
quiero gestionar los usuarios del sistema,
para controlar el acceso a la plataforma.

Criterios de aceptación:

Puede consultar, registrar y modificar usuarios.
Puede asignar y cambiar roles (prestador, administrador).
Puede habilitar o deshabilitar cuentas.
Los cambios de rol o estado afectan de inmediato el acceso a las funciones protegidas.
HU10 — Administrar atractivos turísticos
Como administrador,
quiero gestionar la información de los atractivos turísticos,
para mantener disponible información turística actualizada.

Criterios de aceptación:

Puede registrar, consultar y modificar atractivos.
Puede controlar el estado de publicación.
Los datos incluyen nombre, descripción, categoría, ubicación e imágenes.
HU11 — Administrar eventos y festividades
Como administrador,
quiero gestionar eventos y festividades,
para mantener actualizada la oferta de actividades turísticas.

Criterios de aceptación:

Puede registrar, consultar y modificar eventos.
Puede controlar el estado de publicación.
Los datos incluyen nombre, descripción, fecha, horario y ubicación.
HU12 — Administrar rutas turísticas
Como administrador,
quiero gestionar las rutas turísticas,
para mantener disponibles recorridos turísticos actualizados.

Criterios de aceptación:

Puede registrar, consultar y modificar rutas.
Puede agregar, modificar, eliminar y ordenar puntos de interés de una ruta.
Puede controlar el estado de publicación de cada ruta.
Resumen de historias por actor
Actor	Historias
Visitante	HU01, HU02, HU03, HU04, HU05
Prestador turístico	HU06, HU07
Administrador	HU08, HU09, HU10, HU11, HU12
Tabla de criterios de aceptación (vista consolidada)
Historia	Criterios de aceptación principales
HU01	Mostrar atractivos publicados con nombre, descripción, ubicación e imágenes; permitir detalle y mapa.
HU02	Buscar por nombre o categoría; mostrar resultados o mensaje de “sin coincidencias”.
HU03	Mostrar eventos con fechas, lugares y descripciones; diferenciar próximos y finalizados.
HU04	Mostrar rutas con recorrido y puntos de interés.
HU05	Mostrar detalle del servicio/establecimiento: ubicación, horarios y contacto.
HU06	Validar campos obligatorios; asociar a establecimiento autorizado; permitir imágenes.
HU07	Permitir actualizar solo servicios propios o autorizados; validar permisos.
HU08	CRUD de establecimientos + control de publicación.
HU09	CRUD de usuarios + asignación de roles + habilitar/deshabilitar cuentas.
HU10	CRUD de atractivos + control de publicación.
HU11	CRUD de eventos + control de publicación.
HU12	CRUD de rutas + gestión de puntos de interés + control de publicación.