const express = require("express");
const router = express.Router();
const db = require("../data");

// ============================================================
//  CRUD DE USUARIOS  (Create, Read, Update, Delete)
//  Recurso base: /api/usuarios
// ============================================================

// -------- READ (todos) --------
// GET /api/usuarios
// Soporta query params opcionales:
//   ?edadMin=25         -> filtra por edad minima
//   ?buscar=ana         -> busca por nombre (parcial)
//   ?limite=2           -> limita la cantidad de resultados
//   ?orden=edad         -> ordena por 'edad' o 'nombre'
router.get("/", (req, res) => {
  let resultado = db.listar();
  const { edadMin, buscar, limite, orden } = req.query;

  if (edadMin) {
    resultado = resultado.filter((u) => u.edad >= Number(edadMin));
  }
  if (buscar) {
    const texto = buscar.toLowerCase();
    resultado = resultado.filter((u) => u.nombre.toLowerCase().includes(texto));
  }
  if (orden === "edad") {
    resultado = [...resultado].sort((a, b) => a.edad - b.edad);
  } else if (orden === "nombre") {
    resultado = [...resultado].sort((a, b) => a.nombre.localeCompare(b.nombre));
  }
  if (limite) {
    resultado = resultado.slice(0, Number(limite));
  }

  res.status(200).json({
    mensaje: "Lista de usuarios obtenida correctamente.",
    metodo: "GET",
    filtrosAplicados: req.query,
    total: resultado.length,
    datos: resultado,
  });
});

// -------- READ (uno) --------
// GET /api/usuarios/:id   ->  path param (parametro de ruta)
router.get("/:id", (req, res) => {
  const usuario = db.obtenerPorId(req.params.id);
  if (!usuario) {
    return res.status(404).json({
      error: "No encontrado",
      mensaje: `No existe un usuario con id ${req.params.id}.`,
    });
  }
  res.status(200).json({
    mensaje: "Usuario encontrado.",
    metodo: "GET",
    datos: usuario,
  });
});

// -------- CREATE --------
// POST /api/usuarios   ->  datos enviados en el body (JSON)
router.post("/", (req, res) => {
  const { nombre, email, edad } = req.body;

  if (!nombre || !email) {
    return res.status(400).json({
      error: "Solicitud incorrecta",
      mensaje: "Los campos 'nombre' y 'email' son obligatorios.",
      recibido: req.body,
    });
  }

  const nuevo = db.crear({ nombre, email, edad });
  res.status(201).json({
    mensaje: "Usuario creado correctamente.",
    metodo: "POST",
    datos: nuevo,
  });
});

// -------- UPDATE (reemplazo total) --------
// PUT /api/usuarios/:id  -> reemplaza TODOS los campos del recurso
router.put("/:id", (req, res) => {
  const { nombre, email, edad } = req.body;

  if (!nombre || !email || edad === undefined) {
    return res.status(400).json({
      error: "Solicitud incorrecta",
      mensaje: "PUT requiere el objeto completo: 'nombre', 'email' y 'edad'.",
      recibido: req.body,
    });
  }

  const actualizado = db.reemplazar(req.params.id, { nombre, email, edad });
  if (!actualizado) {
    return res.status(404).json({
      error: "No encontrado",
      mensaje: `No existe un usuario con id ${req.params.id}.`,
    });
  }

  res.status(200).json({
    mensaje: "Usuario reemplazado correctamente (PUT).",
    metodo: "PUT",
    datos: actualizado,
  });
});

// -------- UPDATE (parcial) --------
// PATCH /api/usuarios/:id -> actualiza SOLO los campos enviados
router.patch("/:id", (req, res) => {
  if (!req.body || Object.keys(req.body).length === 0) {
    return res.status(400).json({
      error: "Solicitud incorrecta",
      mensaje: "PATCH requiere al menos un campo para actualizar.",
    });
  }

  const actualizado = db.actualizarParcial(req.params.id, req.body);
  if (!actualizado) {
    return res.status(404).json({
      error: "No encontrado",
      mensaje: `No existe un usuario con id ${req.params.id}.`,
    });
  }

  res.status(200).json({
    mensaje: "Usuario actualizado parcialmente (PATCH).",
    metodo: "PATCH",
    camposModificados: Object.keys(req.body),
    datos: actualizado,
  });
});

// -------- DELETE --------
// DELETE /api/usuarios/:id
router.delete("/:id", (req, res) => {
  const eliminado = db.eliminar(req.params.id);
  if (!eliminado) {
    return res.status(404).json({
      error: "No encontrado",
      mensaje: `No existe un usuario con id ${req.params.id}.`,
    });
  }

  res.status(200).json({
    mensaje: "Usuario eliminado correctamente.",
    metodo: "DELETE",
    datos: eliminado,
  });
});

module.exports = router;
