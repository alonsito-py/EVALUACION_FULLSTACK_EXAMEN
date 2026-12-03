# GameRent — Plataforma de arriendo de videojuegos

Proyecto académico Full Stack desarrollado tomando como referencia la organización de PC Forge.

## Tecnologías
- Frontend: React 19, Vite, Axios y CSS responsive.
- Backend: Java 21, Spring Boot 3.5.16, Spring Web, Spring Data JPA y Spring Security.
- Base de datos: H2 en modo archivo persistente.
- Documentación de API: Swagger / OpenAPI.

## Estructura
```text
GameRent/
├── backend/
│   └── src/main/java/cl/gamerent/
│       ├── config/       # Seguridad y datos iniciales
│       ├── controller/  # Endpoints REST
│       ├── entity/      # 8 entidades JPA y enumeraciones
│       └── repository/  # Repositorios Spring Data
├── frontend/
│   └── src/
│       ├── App.jsx
│       └── index.css
└── docs/
```

## Las ocho entidades
1. Usuario
2. Videojuego
3. Plataforma
4. Categoria
5. CopiaVideojuego
6. Alquiler
7. DetalleAlquiler
8. Pago

## Requisitos
- JDK 21 (debe estar instalado un JDK, no solamente un JRE).
- Node.js 20.19+ o 22.12+ recomendado para Vite.
- Maven Wrapper incluido en backend.

## Ejecutar en Windows

### 1. Backend
Abre CMD en `GameRent\backend` y ejecuta:
```bat
mvnw.cmd spring-boot:run
```
API: http://localhost:8080/api  
Swagger: http://localhost:8080/swagger-ui.html  
Consola H2: http://localhost:8080/h2-console

Datos H2:
- JDBC URL: `jdbc:h2:file:./data/gamerent_db;MODE=MySQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_ON_EXIT=FALSE`
- Usuario: `sa`
- Contraseña: (vacía)

### 2. Frontend
Abre otra terminal en `GameRent\frontend`:
```bat
npm install
npm run dev
```
Abre http://localhost:5173

## Datos de prueba
El DataSeeder crea plataformas PC y PlayStation 5, categorías Acción y Deportes, cuatro videojuegos y sus copias disponibles, además de un usuario administrador:
- Correo: `admin@gamerent.cl`
- Contraseña inicial: `1234`

**Nota de seguridad:** esta primera versión académica deja las rutas REST abiertas para facilitar pruebas locales desde Swagger y el frontend. Antes de publicar el sistema en internet se debe activar autenticación JWT, autorización por rol, validación de DTO y hash BCrypt para contraseñas. La contraseña inicial del administrador se almacena con hash BCrypt. Cambia la clave de prueba antes de cualquier despliegue.

## Endpoints REST principales
Cada recurso ofrece `GET /api/{recurso}`, `GET /api/{recurso}/{id}`, `POST /api/{recurso}`, `PUT /api/{recurso}/{id}` y `DELETE /api/{recurso}/{id}`.

| Recurso | Endpoint |
|---|---|
| Videojuegos | `/api/videojuegos` |
| Plataformas | `/api/plataformas` |
| Categorías | `/api/categorias` |
| Copias | `/api/copias` |
| Usuarios | `/api/usuarios` |
| Alquileres | `/api/alquileres` |
| Detalles | `/api/detalles-alquiler` |
| Pagos | `/api/pagos` |

## Flujo de alquiler de demostración
El frontend localiza una copia disponible, registra un alquiler por siete días, crea el detalle y cambia el estado de la copia a `ALQUILADA`. El flujo es demostrativo: no integra una pasarela de pago ni aplica aún validaciones transaccionales completas.


## Control de stock y prevención de duplicados
Al crear un videojuego desde el panel de administración se puede indicar la disponibilidad inicial (entre 1 y 100 copias). El backend registra el videojuego y genera esa cantidad de copias disponibles en una misma transacción.

No se permite registrar dos veces el mismo título para la misma plataforma. La comprobación se realiza tanto en el frontend para mostrar un aviso inmediato como en el backend para proteger los datos aunque la API se utilice directamente. Si el título ya existe, se debe seleccionar el registro existente en lugar de crear otro.


## Panel de inventario
El panel de administración incluye una tabla por videojuego con stock total activo, copias disponibles, alquiladas, en mantención y retiradas. Para aumentar el stock se generan nuevas copias individuales. Para reducirlo, se marcan copias disponibles como `BAJA` en vez de borrarlas, con el fin de conservar el historial de alquileres y evitar problemas con las relaciones de la base de datos.


## Panel de inventario
El panel administrativo muestra una tabla de stock por videojuego: total activo, copias disponibles, alquiladas, en mantención y retiradas. Para aumentar el stock se crean nuevas copias individuales. Para reducirlo, las copias disponibles se marcan como `BAJA` en vez de borrarlas, conservando el historial de alquileres.
