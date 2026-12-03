// ============================================================
//  Servicio de productos: los 6 endpoints de la API.
//  Reemplaza al antiguo almacenamiento.js (localStorage).
//  Aquí solo van las peticiones (fetch); nada de DOM.
// ============================================================

// GET /productos -> lista completa (no necesita token)
function listarProductos() {
  return pedirApi("/productos");
}

// GET /productos/:id -> un producto (404 si no existe)
function obtenerProducto(id) {
  return pedirApi("/productos/" + id);
}

// POST /productos -> crea y devuelve el producto con su id
function crearProducto(datos) {
  return pedirApi("/productos", { metodo: "POST", datos, conToken: true });
}

// PUT /productos/:id -> reemplaza TODOS los datos (formulario de editar)
function reemplazarProducto(id, datos) {
  return pedirApi("/productos/" + id, { metodo: "PUT", datos, conToken: true });
}

// PATCH /productos/:id -> cambia solo algunos campos (ej. { disponible: false })
function modificarProducto(id, cambios) {
  return pedirApi("/productos/" + id, { metodo: "PATCH", datos: cambios, conToken: true });
}

// DELETE /productos/:id -> borra (solo admin; 403 si no lo es)
function eliminarProducto(id) {
  return pedirApi("/productos/" + id, { metodo: "DELETE", conToken: true });
}
