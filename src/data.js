let usuarios = [
  { id: 1, nombre: "Ana Torres", email: "ana@ejemplo.com", edad: 28 },
  { id: 2, nombre: "Luis Gomez", email: "luis@ejemplo.com", edad: 34 },
  { id: 3, nombre: "Maria Ruiz", email: "maria@ejemplo.com", edad: 22 },
];

let siguienteId = 4;

function listar() {
  return usuarios;
}

function obtenerPorId(id) {
  return usuarios.find((u) => u.id === Number(id));
}

function crear({ nombre, email, edad }) {
  const nuevo = { id: siguienteId++, nombre, email, edad };
  usuarios.push(nuevo);
  return nuevo;
}

function reemplazar(id, { nombre, email, edad }) {
  const usuario = obtenerPorId(id);
  if (!usuario) return null;
  usuario.nombre = nombre;
  usuario.email = email;
  usuario.edad = edad;
  return usuario;
}

function actualizarParcial(id, cambios) {
  const usuario = obtenerPorId(id);
  if (!usuario) return null;
  Object.assign(usuario, cambios);
  return usuario;
}

function eliminar(id) {
  const indice = usuarios.findIndex((u) => u.id === Number(id));
  if (indice === -1) return null;
  const [eliminado] = usuarios.splice(indice, 1);
  return eliminado;
}

module.exports = {
  listar,
  obtenerPorId,
  crear,
  reemplazar,
  actualizarParcial,
  eliminar,
};
