const express = require("express");
const router = express.Router();

// ============================================================
//  INSPECCION DE PETICIONES
//  Herramientas para "ver" que contiene cada request.
//  Base: /api/inspeccion
// ============================================================

// GET /api/inspeccion/eco
// Devuelve TODO lo que el servidor recibio de tu peticion.
// Sirve para cualquier metodo: prueba tambien con POST, PUT, etc.
router.all("/eco", (req, res) => {
  res.status(200).json({
    mensaje: "Eco de tu peticion: esto fue lo que el servidor recibio.",
    metodo: req.method,
    url: req.originalUrl,
    ruta: req.path,
    queryParams: req.query,
    headers: req.headers,
    body: req.body,
    ip: req.ip,
  });
});

// GET /api/inspeccion/query
// Enfocado en QUERY PARAMS.  Ej: /api/inspeccion/query?nombre=ana&edad=20
router.get("/query", (req, res) => {
  const claves = Object.keys(req.query);
  res.status(200).json({
    mensaje: claves.length
      ? "Estos son los query params que enviaste."
      : "No enviaste query params. Prueba con ?nombre=ana&edad=20",
    cantidad: claves.length,
    queryParams: req.query,
  });
});

// GET /api/inspeccion/headers
// Enfocado en los HEADERS (encabezados) de la peticion.
router.get("/headers", (req, res) => {
  res.status(200).json({
    mensaje: "Estos son los headers (encabezados) que enviaste.",
    headers: req.headers,
    ejemplosComunes: {
      "content-type": req.get("content-type") || "(no enviado)",
      "user-agent": req.get("user-agent") || "(no enviado)",
      authorization: req.get("authorization") || "(no enviado)",
    },
  });
});

// POST /api/inspeccion/body
// Enfocado en el BODY (cuerpo) de la peticion. Envia JSON.
router.post("/body", (req, res) => {
  const vacio = !req.body || Object.keys(req.body).length === 0;
  res.status(200).json({
    mensaje: vacio
      ? "No enviaste body. Manda un JSON con Content-Type: application/json"
      : "Este es el body (cuerpo) que enviaste.",
    contentType: req.get("content-type") || "(no enviado)",
    body: req.body,
  });
});

// GET /api/inspeccion/params/:categoria/:id
// Enfocado en PATH PARAMS (parametros de ruta).
router.get("/params/:categoria/:id", (req, res) => {
  res.status(200).json({
    mensaje: "Estos son los path params (parametros de ruta) de la URL.",
    plantilla: "/api/inspeccion/params/:categoria/:id",
    pathParams: req.params,
  });
});

module.exports = router;
