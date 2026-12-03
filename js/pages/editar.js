// editar-producto.html: carga el producto (GET) y guarda los cambios (PUT).
// PUT porque el formulario manda TODOS los datos del producto.

const idProductoEditado = new URLSearchParams(window.location.search).get("id");

function mostrarProductoNoEncontrado() {
  formulario.hidden = true;
  document.getElementById("mensaje-no-encontrado").hidden = false;
}

async function manejarEnvioEdicion(evento) {
  evento.preventDefault();
  limpiarErrores();
  ocultarAviso();
  bloquearEnvio(true, "Guardando…");

  const datos = { ...leerDatosFormulario(), disponible: leerEstadoActivo() };

  try {
    const actualizado = await reemplazarProducto(idProductoEditado, datos);
    mostrarAviso("Producto «" + actualizado.nombre + "» actualizado correctamente.");
    window.scrollTo({ top: 0, behavior: "smooth" });
  } catch (error) {
    if (error.estado === 404) mostrarProductoNoEncontrado();
    else mostrarErrorDeApi(error);
  }
  bloquearEnvio(false, "Guardar cambios");
}

async function cargarProductoEditado() {
  formulario.hidden = true; // se muestra cuando llegan los datos
  try {
    const producto = await obtenerProducto(idProductoEditado); // GET /productos/:id
    rellenarFormulario(producto);
    mostrarEstadoActivo(producto);
    actualizarVistaPrevia();
    formulario.hidden = false;
    formulario.addEventListener("submit", manejarEnvioEdicion);
  } catch (error) {
    if (error.estado === 404) mostrarProductoNoEncontrado();
    else mostrarAviso(error.message, "error");
  }
}

cargarProductoEditado();
