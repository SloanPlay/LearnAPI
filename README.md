# LearnAPI

API en **Node.js + Express** para aprender y **simular peticiones HTTP**: CRUD completo, codigos de estado, query params, path params, headers y body. Todo en espanol y con una pagina web interactiva para probar sin instalar nada.

## Requisitos

- Node.js 18 o superior (probado en v22).

## Instalacion y ejecucion

```bash
npm install
npm start        # inicia el servidor
npm run dev      # modo desarrollo (reinicio automatico)
```

Luego abre en el navegador:

- Documentacion + simulador: <http://localhost:3000>
- Resumen de la API (JSON): <http://localhost:3000/api>

## Que puedes aprender aqui

| Tema | Donde |
|------|-------|
| GET, POST, PUT, PATCH, DELETE | `/api/usuarios` |
| Path params (`:id`) | `/api/usuarios/1` |
| Query params (filtros) | `/api/usuarios?edadMin=25&orden=edad&limite=2` |
| Body JSON | POST/PUT/PATCH a `/api/usuarios` |
| Status codes reales | `/api/status/:codigo` |
| Ver headers, body, query | `/api/inspeccion/*` |

## Endpoints

### CRUD de usuarios (`/api/usuarios`)

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/api/usuarios` | Lista usuarios. Query: `edadMin`, `buscar`, `orden`, `limite` |
| GET | `/api/usuarios/:id` | Un usuario por id (404 si no existe) |
| POST | `/api/usuarios` | Crea usuario (body JSON). Responde 201 |
| PUT | `/api/usuarios/:id` | Reemplaza el usuario completo |
| PATCH | `/api/usuarios/:id` | Actualiza solo los campos enviados |
| DELETE | `/api/usuarios/:id` | Elimina un usuario |

### Status codes (`/api/status`)

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | `/api/status` | Catalogo de codigos HTTP explicados |
| GET | `/api/status/:codigo` | Responde REALMENTE con ese codigo (ej: 404, 500, 201) |

### Inspeccion (`/api/inspeccion`)

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| ALL | `/api/inspeccion/eco` | Devuelve todo lo que enviaste |
| GET | `/api/inspeccion/query` | Muestra los query params |
| GET | `/api/inspeccion/headers` | Muestra los headers |
| POST | `/api/inspeccion/body` | Muestra el body JSON |
| GET | `/api/inspeccion/params/:categoria/:id` | Muestra los path params |

## Ejemplos con curl

```bash
# Listar con filtros
curl "http://localhost:3000/api/usuarios?edadMin=25&orden=edad"

# Crear
curl -X POST http://localhost:3000/api/usuarios \
  -H "Content-Type: application/json" \
  -d "{\"nombre\":\"Pedro\",\"email\":\"pedro@ejemplo.com\",\"edad\":30}"

# Editar parcial
curl -X PATCH http://localhost:3000/api/usuarios/2 \
  -H "Content-Type: application/json" -d "{\"edad\":40}"

# Eliminar
curl -X DELETE http://localhost:3000/api/usuarios/3

# Provocar un status especifico
curl -i http://localhost:3000/api/status/500
```

## Estructura del proyecto

```
LearnAPI/
├── index.js              # Servidor Express y middlewares
├── public/
│   └── index.html        # Documentacion + simulador web
└── src/
    ├── data.js           # "Base de datos" en memoria
    └── routes/
        ├── crud.js       # CRUD de usuarios
        ├── statusCodes.js# Codigos de estado HTTP
        └── inspeccion.js # Ver query, headers, body, params
```

> Nota: los datos se guardan en memoria, por lo que se reinician cada vez que reinicias el servidor.
