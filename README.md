# SuperStock

Sistema de inventario para supermercados y tiendas de barrio, con registro de códigos de barras EAN-13.
Front-end hecho con HTML5, CSS3 y JavaScript puro. **Los datos vienen de la API** (repositorio `3-corte`, Node.js + Express + MySQL) usando `fetch`; `localStorage` solo guarda el token de la sesión.

**Integrantes:** George Mackleiff Torres Serrano y Jeremy Anthuan Pabón

## Cómo usarlo

1. Enciende la API (repositorio `3-corte`): `npm install` y luego `npm start` → `http://localhost:3000`.
2. Abre `index.html` con **Live Server** (no con doble clic).
3. Crea una cuenta o inicia sesión.

Si la API corre en otra dirección, cámbiala en `js/config.js`.

## Funciones

- Registro, inicio y cierre de sesión con token JWT.
- CRUD completo de productos con los 6 endpoints de la API (GET, GET por id, POST, PUT, PATCH y DELETE).
- Los errores que devuelve la API se muestran debajo de cada campo del formulario.
- Buscador que filtra el listado mientras se escribe (nombre, código o categoría, sin importar tildes).
- Vista previa y detalle con el código de barras dibujado, e imagen del producto.
- Cambio rápido de disponibilidad (PATCH) y eliminación con confirmación (solo administradores).

## Estructura

```
SuperStock/
├── index.html                login y registro
├── app.html                  el CRUD (listado de productos)
├── registrar-producto.html   crear (POST)
├── editar-producto.html      editar (GET + PUT)
├── detalle-producto.html     ver uno (GET por id)
├── css/estilos.css
└── js/
    ├── config.js             la URL de la API
    ├── sesion.js             guarda y borra el token
    ├── services/             aquí van todos los fetch
    │   ├── api.js                 función base pedirApi() (token, JSON y errores)
    │   ├── auth.service.js        registro e inicio de sesión
    │   └── productos.service.js   los 6 endpoints de productos
    ├── pages/                DOM y eventos de cada página
    │   ├── login.js, encabezado.js
    │   ├── app-listado.js, app-disponibilidad.js, app-eliminar.js
    │   ├── registrar.js, editar.js, detalle.js
    │   └── comun/            piezas de DOM compartidas (avisos, errores, formulario, imagen)
    └── utilidades/           funciones sin DOM ni fetch
        ├── formato.js             precio y fecha
        ├── codigo-barras.js       dibuja el EAN-13 en SVG
        ├── imagen.js              reduce la foto antes de enviarla
        └── inventario.js          búsqueda y estado del stock
```

## Buenas prácticas aplicadas

Nombres descriptivos, responsabilidad única por archivo (services no tocan el DOM, pages no hacen fetch), funciones cortas, código sin repetir (DRY) y uso de `const` y `let` (sin `var`).
