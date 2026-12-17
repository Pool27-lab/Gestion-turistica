
import express from "express";
import cors from "cors";
import routes from "./routes";

import swaggerUi from "swagger-ui-express";
import swaggerSpec from "../config/swagger";

const app = express();

// Orígenes permitidos para acceder al backend

const origenesPermitidos = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://turismo-huamanga.vercel.app",
  ...(process.env.FRONTEND_URL || "")
    .split(",")
    .map((origen) => origen.trim())
    .filter(Boolean),
];


// Configuración de CORS
app.use(
  cors({
    origin: (origin, callback) => {
      // Permite solicitudes sin origen, como herramientas de prueba
      if (!origin || origenesPermitidos.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origen no permitido por CORS"));
      }
    },
  })
);

// Interpretar solicitudes JSON
app.use(express.json());

// Interpretar formularios
app.use(express.urlencoded({ extended: true }));

// Documentación Swagger
app.use(
  "/api/docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "API - Turismo Huamanga",
  })
);

// Especificación OpenAPI en formato JSON
app.get("/api/docs.json", (_req, res) => {
  res.json(swaggerSpec);
});

// Rutas principales de la API
app.use("/api", routes);

export default app;
