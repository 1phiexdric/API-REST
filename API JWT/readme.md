# Agenda Compartible - API

Esta es la documentación de la API REST para la aplicación de Agenda Compartible. La API está construida con Node.js, Express y MongoDB, y utiliza autenticación por medio de JSON Web Tokens (JWT).

## Autenticación

Casi todas las rutas de esta API están protegidas. Para acceder a ellas, necesitas obtener un token JWT y enviarlo en el encabezado de autorización de tus peticiones con el formato `Bearer <token>`.

### `POST /api/users/register`

Registra un nuevo usuario.

**Body (raw, JSON):**
```json
{
    "username": "nombredeusuario",
    "email": "usuario@ejemplo.com",
    "password": "unacontraseñasegura"
}
```

### `POST /api/users/login`

Autentica a un usuario y devuelve un token JWT si las credenciales son correctas.

**Body (raw, JSON):**
```json
{
    "email": "usuario@ejemplo.com",
    "password": "unacontraseñasegura"
}
```

**Respuesta exitosa (200 OK):**
```json
{
    "token": "ey... (un token JWT muy largo)"
}
```

---

## Endpoints de Calendarios (`/api/calendars`)

*Todas las rutas requieren autenticación.*

### `POST /`

Crea un nuevo calendario para el usuario autenticado.

**Body (raw, JSON):**
```json
{
    "title": "Calendario de Trabajo",
    "description": "Eventos y reuniones relacionados con el trabajo."
}
```

### `GET /`

Obtiene todos los calendarios pertenecientes al usuario autenticado.

### `GET /:id`

Obtiene un calendario específico por su ID. El calendario debe pertenecer al usuario autenticado.

### `PATCH /:id`

Actualiza el `title` o la `description` de un calendario específico. El calendario debe pertenecer al usuario autenticado.

**Body (raw, JSON):**
```json
{
    "title": "Nuevo título del calendario"
}
```

### `DELETE /:id`

Elimina un calendario específico. El calendario debe pertenecer al usuario autenticado.

---

*Esta documentación se irá actualizando a medida que se añadan nuevas funcionalidades.*
