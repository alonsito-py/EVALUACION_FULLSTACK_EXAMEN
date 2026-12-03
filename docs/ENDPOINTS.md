# API REST GameRent

Base URL: `http://localhost:8080/api`

Todos los recursos cuentan con operaciones CRUD:
- `GET /{recurso}`: lista.
- `GET /{recurso}/{id}`: consulta por identificador.
- `POST /{recurso}`: crea.
- `PUT /{recurso}/{id}`: actualiza.
- `DELETE /{recurso}/{id}`: elimina.

Recursos: `videojuegos`, `plataformas`, `categorias`, `copias`, `usuarios`, `alquileres`, `detalles-alquiler`, `pagos`.

Swagger UI: `http://localhost:8080/swagger-ui.html`.


## Alta de videojuego con stock inicial
`POST /api/videojuegos` acepta los campos habituales del videojuego y el campo adicional `stockInicial` (entero entre 1 y 100). Ejemplo:

```json
{
  "titulo": "Horizon Forbidden West",
  "descripcion": "Aventura de mundo abierto",
  "precioDiario": 2500,
  "anioLanzamiento": 2022,
  "imageKey": "horizon.jpg",
  "stockInicial": 3,
  "plataforma": { "id": 2 },
  "categoria": { "id": 1 },
  "activo": true
}
```

El backend crea el registro del videojuego y tres copias en estado `DISPONIBLE`. Si ya existe el mismo título para esa plataforma, responde con HTTP `409 Conflict` y no crea un segundo registro.
