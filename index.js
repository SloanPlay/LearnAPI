const express = require("express");
const path = require("path");

const crudRoutes = require("./src/routes/crud");
const statusRoutes = require("./src/routes/statusCodes");
const inspeccionRoutes = require("./src/routes/inspeccion");

const app = express();
const PUERTO = process.env.PORT || 3000;

// ------------------------------------------------------------
//  MIDDLEWARES GLOBALES
// ------------------------------------------------------------

// Permite leer body en formato JSON:  { "clave": "valor" }
app.use(express.json());
// Permite leer body de formularios: clave=valor&clave2=valor2
app.use(express.urlencoded({ extended: true }));

// Middleware que registra en consola cada peticion que llega.
app.use((req, res, next) => {
  const hora = new Date().toLocaleTimeString("es-ES");
  console.log(`[${hora}] ${req.method} ${req.originalUrl}`);
  next();
});

// Sirve la documentacion (pagina web) desde la carpeta /public
app.use(express.static(path.join(__dirname, "public")));

// ------------------------------------------------------------
//  RUTAS DE LA API
// ------------------------------------------------------------
app.use("/api/usuarios", crudRoutes);
app.use("/api/status", statusRoutes);
app.use("/api/inspeccion", inspeccionRoutes);

// Ruta de bienvenida en JSON con el resumen de endpoints.
app.get("/api", (req, res) => {
  res.status(200).json({
    mensaje: "Bienvenido a LearnAPI - API para aprender peticiones HTTP.",
    documentacionWeb: "Abre http://localhost:" + PUERTO + " en el navegador.",
    endpoints: {
      crud: {
        "GET /api/usuarios": "Listar usuarios (soporta query params).",
        "GET /api/usuarios/:id": "Obtener un usuario por id.",
        "POST /api/usuarios": "Crear usuario (body JSON).",
        "PUT /api/usuarios/:id": "Reemplazar usuario completo.",
        "PATCH /api/usuarios/:id": "Actualizar parcialmente un usuario.",
        "DELETE /api/usuarios/:id": "Eliminar un usuario.",
      },
      statusCodes: {
        "GET /api/status": "Catalogo de codigos HTTP.",
        "GET /api/status/:codigo": "Responde con ese codigo (ej: 404, 500).",
      },
      inspeccion: {
        "ALL /api/inspeccion/eco": "Devuelve todo lo que enviaste.",
        "GET /api/inspeccion/query": "Muestra los query params.",
        "GET /api/inspeccion/headers": "Muestra los headers.",
        "POST /api/inspeccion/body": "Muestra el body enviado.",
        "GET /api/inspeccion/params/:categoria/:id": "Muestra path params.",
      },
    },
  });
});

// ------------------------------------------------------------
//  MANEJO DE ERRORES
// ------------------------------------------------------------

// 404 - Ruta no encontrada
app.use((req, res) => {
  res.status(404).json({
    error: "Ruta no encontrada",
    mensaje: `La ruta ${req.method} ${req.originalUrl} no existe en esta API.`,
    sugerencia: "Consulta GET /api para ver los endpoints disponibles.",
  });
});

// 500 - Error interno (por ejemplo, JSON mal formado en el body)
app.use((err, req, res, next) => {
  console.error("Error:", err.message);
  res.status(err.status || 500).json({
    error: "Error en el servidor",
    mensaje: err.message,
  });
});

app.listen(PUERTO, () => {
  console.log("========================================");
  console.log("  LearnAPI corriendo!");
  console.log("  Web:  http://localhost:" + PUERTO);
  console.log("  API:  http://localhost:" + PUERTO + "/api");
  console.log("========================================");
});
