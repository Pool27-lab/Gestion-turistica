
import swaggerJsdoc from "swagger-jsdoc";

type OperationOptions = {
  protected?: boolean;
  role?: string;
  successCode?: number;
  params?: string[];
};

const operation = (
  summary: string,
  tag: string,
  options: OperationOptions = {}
) => ({
  summary,
  tags: [tag],

  ...(options.role
    ? { description: `Acceso permitido para el rol ${options.role}.` }
    : {}),

  ...(options.protected
    ? { security: [{ bearerAuth: [] }] }
    : {}),

  ...(options.params
    ? {
        parameters: options.params.map((param) => ({
          name: param,
          in: "path",
          required: true,
          schema: { type: "integer" },
          description: `Identificador: ${param}`,
        })),
      }
    : {}),

  responses: {
    [String(options.successCode || 200)]: {
      description: "Solicitud procesada correctamente",
    },
    "400": { description: "Solicitud incorrecta" },
    "401": { description: "Token no válido o no proporcionado" },
    "403": { description: "No tiene permisos para esta operación" },
    "404": { description: "Recurso no encontrado" },
    "500": { description: "Error interno del servidor" },
  },
});

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "API - Sistema Integral de Gestión Turística de Huamanga",
      version: "1.0.0",
      description:
        "Documentación de los servicios REST del Sistema Integral de Gestión Turística de Huamanga.",
    },

    servers: [
      {
        url: "http://localhost:3000/api",
        description: "Servidor local",
      },
      {
        url: "https://api-turismo-huamanga.onrender.com/api",
        description: "Servidor de producción - Render",
      },
    ],

    tags: [
      { name: "Sistema", description: "Estado del servidor" },
      { name: "Autenticación", description: "Inicio de sesión" },
      { name: "Usuarios", description: "Gestión de usuarios y prestadores" },
      { name: "Establecimientos", description: "Gestión de establecimientos turísticos" },
      { name: "Categorías de establecimiento", description: "Consulta de categorías" },
      { name: "Categorías de servicio", description: "Consulta de categorías" },
      { name: "Servicios turísticos", description: "Gestión de servicios turísticos" },
      { name: "Atractivos turísticos", description: "Gestión de atractivos turísticos" },
      { name: "Rutas turísticas", description: "Gestión de rutas turísticas" },
      { name: "Ubicaciones de ruta", description: "Gestión de ubicaciones" },
      { name: "Eventos turísticos", description: "Gestión de eventos y festividades" },
      { name: "Consultas públicas", description: "Consultas de información turística" },
    ],

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description: "Introduce el token JWT obtenido al iniciar sesión.",
        },
      },
    },

    paths: {
      // SISTEMA
      "/health": {
        get: operation("Verificar el estado de la API", "Sistema"),
      },

      // AUTENTICACIÓN
      "/auth/login": {
        post: operation("Iniciar sesión en el sistema", "Autenticación", {
          successCode: 200,
        }),
      },

      // USUARIOS
      "/usuarios": {
        get: operation("Listar usuarios", "Usuarios", {
          protected: true,
          role: "ADMINISTRADOR",
        }),
      },

      "/usuarios/prestadores": {
        post: operation("Registrar prestador turístico", "Usuarios", {
          protected: true,
          role: "ADMINISTRADOR",
          successCode: 201,
        }),
      },

      "/usuarios/{id}": {
        get: operation("Buscar usuario por ID", "Usuarios", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
        put: operation("Actualizar usuario", "Usuarios", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
      },

      "/usuarios/{id}/desactivar": {
        patch: operation("Desactivar usuario", "Usuarios", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
      },

      // ESTABLECIMIENTOS
      "/establecimientos/admin": {
        post: operation(
          "Registrar establecimiento asignándolo a un prestador",
          "Establecimientos",
          {
            protected: true,
            role: "ADMINISTRADOR",
            successCode: 201,
          }
        ),
      },

      "/establecimientos": {
        get: operation("Listar todos los establecimientos", "Establecimientos", {
          protected: true,
          role: "ADMINISTRADOR",
        }),
        post: operation("Registrar establecimiento propio", "Establecimientos", {
          protected: true,
          role: "PRESTADOR",
          successCode: 201,
        }),
      },

      "/establecimientos/mis-establecimientos": {
        get: operation("Consultar establecimientos propios", "Establecimientos", {
          protected: true,
          role: "PRESTADOR",
        }),
      },

      "/establecimientos/{id}": {
        get: operation("Consultar establecimiento por ID", "Establecimientos", {
          params: ["id"],
        }),
        put: operation("Actualizar establecimiento propio", "Establecimientos", {
          protected: true,
          role: "PRESTADOR",
          params: ["id"],
        }),
      },

      // CATEGORÍAS
      "/categorias-establecimiento": {
        get: operation("Listar categorías de establecimiento", "Categorías de establecimiento", {
          protected: true,
          role: "ADMINISTRADOR",
        }),
      },

      "/categorias-establecimiento/{id}": {
        get: operation("Buscar categoría de establecimiento por ID", "Categorías de establecimiento", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
      },

      "/categorias-servicio": {
        get: operation("Listar categorías de servicio", "Categorías de servicio", {
          protected: true,
          role: "ADMINISTRADOR",
        }),
      },

      "/categorias-servicio/{id}": {
        get: operation("Buscar categoría de servicio por ID", "Categorías de servicio", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
      },

      // SERVICIOS TURÍSTICOS
      "/servicios-turisticos/admin": {
        post: operation("Registrar servicio en cualquier establecimiento", "Servicios turísticos", {
          protected: true,
          role: "ADMINISTRADOR",
          successCode: 201,
        }),
      },

      "/servicios-turisticos": {
        get: operation("Listar todos los servicios", "Servicios turísticos", {
          protected: true,
          role: "ADMINISTRADOR",
        }),
        post: operation("Registrar servicio en establecimiento propio", "Servicios turísticos", {
          protected: true,
          role: "PRESTADOR",
          successCode: 201,
        }),
      },

      "/servicios-turisticos/mis-servicios/{establecimientoId}": {
        get: operation("Listar servicios de un establecimiento propio", "Servicios turísticos", {
          protected: true,
          role: "PRESTADOR",
          params: ["establecimientoId"],
        }),
      },

      "/servicios-turisticos/{id}": {
        get: operation("Buscar servicio por ID", "Servicios turísticos", {
          params: ["id"],
        }),
        put: operation("Actualizar servicio propio", "Servicios turísticos", {
          protected: true,
          role: "PRESTADOR",
          params: ["id"],
        }),
        delete: operation("Desactivar servicio propio", "Servicios turísticos", {
          protected: true,
          role: "PRESTADOR",
          params: ["id"],
        }),
      },

      // ATRACTIVOS TURÍSTICOS
      "/atractivos-turisticos": {
        get: operation("Listar atractivos turísticos activos", "Atractivos turísticos"),
        post: operation("Registrar atractivo turístico", "Atractivos turísticos", {
          protected: true,
          role: "ADMINISTRADOR",
          successCode: 201,
        }),
      },

      "/atractivos-turisticos/{id}": {
        get: operation("Buscar atractivo por ID", "Atractivos turísticos", {
          params: ["id"],
        }),
        put: operation("Actualizar atractivo turístico", "Atractivos turísticos", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
        delete: operation("Desactivar atractivo turístico", "Atractivos turísticos", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
      },

      // RUTAS TURÍSTICAS
      "/rutas-turisticas": {
        get: operation("Listar rutas turísticas", "Rutas turísticas"),
        post: operation("Registrar ruta turística", "Rutas turísticas", {
          protected: true,
          role: "ADMINISTRADOR",
          successCode: 201,
        }),
      },

      "/rutas-turisticas/{id}": {
        get: operation("Buscar ruta por ID", "Rutas turísticas", {
          params: ["id"],
        }),
        put: operation("Actualizar ruta turística", "Rutas turísticas", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
        delete: operation("Desactivar ruta turística", "Rutas turísticas", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
      },

      // UBICACIONES DE RUTA
      "/ubicaciones-ruta": {
        post: operation("Registrar ubicación de ruta", "Ubicaciones de ruta", {
          protected: true,
          role: "ADMINISTRADOR",
          successCode: 201,
        }),
      },

      "/ubicaciones-ruta/ruta/{rutaId}": {
        get: operation("Consultar ubicaciones de una ruta", "Ubicaciones de ruta", {
          params: ["rutaId"],
        }),
      },

      "/ubicaciones-ruta/{id}": {
        get: operation("Buscar ubicación por ID", "Ubicaciones de ruta", {
          params: ["id"],
        }),
        put: operation("Actualizar ubicación", "Ubicaciones de ruta", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
        delete: operation("Eliminar ubicación", "Ubicaciones de ruta", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
      },

      // EVENTOS TURÍSTICOS
      "/eventos-turisticos": {
        get: operation("Listar eventos y festividades", "Eventos turísticos"),
        post: operation("Registrar evento turístico", "Eventos turísticos", {
          protected: true,
          role: "ADMINISTRADOR",
          successCode: 201,
        }),
      },

      "/eventos-turisticos/{id}": {
        get: operation("Buscar evento por ID", "Eventos turísticos", {
          params: ["id"],
        }),
        put: operation("Actualizar evento turístico", "Eventos turísticos", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
        delete: operation("Desactivar evento turístico", "Eventos turísticos", {
          protected: true,
          role: "ADMINISTRADOR",
          params: ["id"],
        }),
      },

      // CONSULTAS PÚBLICAS
      "/consultas-turisticas/establecimientos": {
        get: operation("Consultar establecimientos turísticos", "Consultas públicas"),
      },

      "/consultas-turisticas/servicios": {
        get: operation("Consultar servicios turísticos", "Consultas públicas"),
      },

      "/consultas-turisticas/atractivos": {
        get: operation("Consultar atractivos turísticos", "Consultas públicas"),
      },

      "/consultas-turisticas/rutas": {
        get: operation("Consultar rutas turísticas", "Consultas públicas"),
      },

      "/consultas-turisticas/rutas/{id}/ubicaciones": {
        get: operation("Consultar ubicaciones de una ruta", "Consultas públicas", {
          params: ["id"],
        }),
      },

      "/consultas-turisticas/eventos": {
        get: operation("Consultar eventos y festividades", "Consultas públicas"),
      },
    },
  },

  apis: [],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
