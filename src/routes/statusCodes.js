const express = require("express");
const router = express.Router();

// ============================================================
//  STATUS CODES (Codigos de estado HTTP)
//  Base: /api/status
// ============================================================

const CATALOGO = {
  // 1xx - Informativos
  100: "Continue - El servidor recibio los encabezados y el cliente debe continuar.",
  // 2xx - Exito
  200: "OK - La peticion se realizo con exito.",
  201: "Created - Se creo un nuevo recurso.",
  202: "Accepted - La peticion se acepto pero aun no se procesa.",
  204: "No Content - Exito, pero no hay contenido que devolver.",
  // 3xx - Redirecciones
  301: "Moved Permanently - El recurso se movio de forma permanente.",
  302: "Found - Redireccion temporal.",
  304: "Not Modified - El recurso no ha cambiado (cache).",
  // 4xx - Errores del cliente
  400: "Bad Request - La peticion es invalida o esta mal formada.",
  401: "Unauthorized - Falta autenticacion.",
  403: "Forbidden - Autenticado, pero sin permisos.",
  404: "Not Found - El recurso no existe.",
  405: "Method Not Allowed - Metodo HTTP no permitido para esta ruta.",
  409: "Conflict - Conflicto con el estado actual del recurso.",
  418: "I'm a teapot - Soy una tetera (codigo de broma del estandar).",
  422: "Unprocessable Entity - Datos validos en forma pero incorrectos.",
  429: "Too Many Requests - Demasiadas peticiones (rate limit).",
  // 5xx - Errores del servidor
  500: "Internal Server Error - Error interno del servidor.",
  502: "Bad Gateway - Respuesta invalida de un servidor intermedio.",
  503: "Service Unavailable - El servidor no esta disponible.",
};

// GET /api/status  -> lista todo el catalogo de codigos
router.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "Catalogo de codigos de estado HTTP.",
    categorias: {
      "1xx": "Informativos",
      "2xx": "Exito",
      "3xx": "Redirecciones",
      "4xx": "Errores del cliente",
      "5xx": "Errores del servidor",
    },
    codigos: CATALOGO,
  });
});

// GET /api/status/:codigo  -> responde CON ese codigo de estado real
// Ejemplos: /api/status/404  /api/status/500  /api/status/201
router.get("/:codigo", (req, res) => {
  const codigo = Number(req.params.codigo);

  if (Number.isNaN(codigo) || codigo < 100 || codigo > 599) {
    return res.status(400).json({
      error: "Codigo invalido",
      mensaje: "Debes indicar un codigo HTTP valido entre 100 y 599.",
    });
  }

  const descripcion = CATALOGO[codigo] || "Codigo HTTP sin descripcion en el catalogo.";

  res.status(codigo).json({
    codigo,
    descripcion,
    mensaje: `Esta respuesta fue enviada con el codigo de estado ${codigo}.`,
  });
});

module.exports = router;
