// ============================================================
//  Reglas del inventario que NO guardan nada ni llaman a la API:
//  búsqueda, filtrado y estado del stock.
//  (Antes era modelo/productos.js; el CRUD se fue a productos.service.js)
// ============================================================

const ESTADO_DISPONIBLE = "Disponible";
const ESTADO_NO_DISPONIBLE = "No disponible";
const ESTADO_AGOTADO = "Agotado";

function estaMarcadoDisponible(producto) {
  return producto.disponible !== false;
}

function calcularEstadoStock(producto) {
  if (!estaMarcadoDisponible(producto)) return ESTADO_NO_DISPONIBLE;
  return producto.cantidad === 0 ? ESTADO_AGOTADO : ESTADO_DISPONIBLE;
}

// Quita tildes y mayúsculas para que "lacteos" encuentre "Lácteos"
function normalizarTexto(texto) {
  return (texto ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

function filtrarProductos(productos, textoBusqueda) {
  const texto = normalizarTexto(textoBusqueda);
  return productos.filter((producto) =>
    [producto.nombre, producto.codigoBarras, producto.categoria].some(
      (campo) => normalizarTexto(campo).includes(texto)
    )
  );
}
