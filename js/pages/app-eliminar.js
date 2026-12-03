// app.html: ventana de confirmación y borrado de productos (DELETE).
// Solo un admin puede borrar: si no lo es, la API responde 403 y se avisa.

const ventanaConfirmacion = document.getElementById("modal-eliminar");
const textoNombreProducto = document.getElementById("modal-nombre-producto");
const botonCancelar = document.getElementById("modal-cancelar");
const botonConfirmar = document.getElementById("modal-confirmar");

let idProductoPorEliminar = null;

function abrirConfirmacion(id) {
  const producto = buscarEnLista(id);
  idProductoPorEliminar = id;
  textoNombreProducto.textContent = "«" + producto.nombre + "»";
  ventanaConfirmacion.hidden = false;
  botonCancelar.focus();
}

function cerrarConfirmacion() {
  idProductoPorEliminar = null;
  ventanaConfirmacion.hidden = true;
  botonConfirmar.disabled = false;
}

async function confirmarEliminacion() {
  const id = idProductoPorEliminar;
  botonConfirmar.disabled = true;

  try {
    await eliminarProducto(id); // DELETE /productos/:id -> 204
    quitarDeLista(id);
    mostrarAviso("Producto eliminado correctamente.");
  } catch (error) {
    // 403 -> "No tienes permiso de administrador"; 404 -> ya no existía
    mostrarAviso(error.message, "error");
    if (error.estado === 404) quitarDeLista(id);
  }
  cerrarConfirmacion();
}

function manejarClicTabla(evento) {
  const botonEliminar = evento.target.closest("[data-id-producto]");
  if (botonEliminar) {
    abrirConfirmacion(Number(botonEliminar.dataset.idProducto));
  }
}

function manejarClicFondo(evento) {
  if (evento.target === ventanaConfirmacion) {
    cerrarConfirmacion();
  }
}

function manejarTecla(evento) {
  if (evento.key === "Escape" && !ventanaConfirmacion.hidden) {
    cerrarConfirmacion();
  }
}

cuerpoTabla.addEventListener("click", manejarClicTabla);
botonCancelar.addEventListener("click", cerrarConfirmacion);
botonConfirmar.addEventListener("click", confirmarEliminacion);
ventanaConfirmacion.addEventListener("click", manejarClicFondo);
document.addEventListener("keydown", manejarTecla);
