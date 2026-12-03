# Convenciones de estilo de código

El código se ordenó para facilitar su lectura, mantenimiento y explicación durante la evaluación.

## Java / Spring Boot
- Paquete declarado al inicio y separado de los imports.
- Imports agrupados antes de la clase.
- Una anotación por línea (`@Entity`, `@Table`, `@RestController`, etc.).
- Clases, métodos y bloques con sangría de cuatro espacios.
- Atributos y métodos separados visualmente.
- Nombres de clases en PascalCase y métodos/atributos en camelCase.

## React / JavaScript
- Componentes React con nombres PascalCase.
- Funciones y variables con camelCase.
- Componentes visuales separados por responsabilidad dentro de `App.jsx`.
- Cliente Axios centralizado en `src/services/api.js`.
- Sangría de dos espacios y bloques JSX distribuidos en varias líneas.

## CSS
- Reglas y declaraciones distribuidas en líneas separadas.
- Sangría de dos espacios para reglas anidadas.
- Estilos agrupados en `src/index.css`.

## Archivos retirados
Se retiraron páginas, servicios, hooks, estilos y recursos heredados de PC Forge que no eran utilizados por GameRent. Esto evita mantener código de otro proyecto y deja la estructura enfocada en la aplicación actual.

La reorganización fue de formato y estructura de lectura; no se cambió intencionalmente el modelo de datos ni los endpoints del backend.
