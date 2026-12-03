# Diseño funcional y modelo de datos — GameRent

## Objetivo
Permitir consultar un catálogo de videojuegos y gestionar el inventario físico de copias, los alquileres y sus pagos.

## Modelo de entidades y relaciones
- **Usuario 1:N Alquiler**: una persona puede registrar varios alquileres.
- **Plataforma 1:N Videojuego**: cada juego pertenece a una plataforma.
- **Categoria 1:N Videojuego**: cada juego se clasifica en una categoría.
- **Videojuego 1:N CopiaVideojuego**: un título puede tener varias copias físicas.
- **Alquiler 1:N DetalleAlquiler**: un alquiler agrupa uno o más ítems.
- **CopiaVideojuego 1:N DetalleAlquiler (histórico)**: una copia puede aparecer en distintos alquileres a lo largo del tiempo, pero solo debe estar asociada a un alquiler activo a la vez.
- **Alquiler 1:N Pago**: se pueden registrar pagos asociados al alquiler.

## Estados
- Copia: `DISPONIBLE`, `ALQUILADA`, `MANTENCION`, `BAJA`.
- Alquiler: `ACTIVO`, `DEVUELTO`, `ATRASADO`, `CANCELADO`.
- Pago: `PENDIENTE`, `PAGADO`, `RECHAZADO`, `REEMBOLSADO`.

## Reglas de negocio previstas
1. Solo se debe alquilar una copia en estado `DISPONIBLE`.
2. La fecha de devolución debe ser posterior a la fecha de alquiler.
3. El total debe corresponder a la suma de los subtotales de sus detalles.
4. Al registrar un alquiler, la copia cambia a `ALQUILADA`.
5. Al devolver una copia, su estado cambia a `DISPONIBLE` y el alquiler pasa a `DEVUELTO` cuando todos sus detalles han sido devueltos.
6. El pago debe asociarse a un alquiler existente y no puede superar el total adeudado.

## Alcance de la versión entregada
Incluye las ocho entidades JPA, repositorios, endpoints CRUD, datos iniciales H2 y un frontend de catálogo con búsqueda, filtro por plataforma, consulta de disponibilidad, registro demostrativo de alquiler y formulario de alta de videojuegos.

Pendiente para una versión de producción: autenticación JWT, autorización ADMINISTRADOR/CLIENTE, DTO y Bean Validation, transacciones de alquiler/devolución, cálculo de multas por atraso, conciliación de pagos y pruebas automatizadas de integración.
