// app.html: clic en la etiqueta de estado -> cambia la disponibilidad.
// Usa PATCH porque solo se cambia UN campo: { disponible: true/false }.

function crearMensajeDisponibilidad(producto) {
  return estaMarcadoDisponible(producto)
    ? "«" + producto.nombre + "» está disponible de nuevo."
    : "«" + producto.nombre + "» quedó como no disponible.";
}

async function manejarClicDisponibilidad(evento) {
  const botonEstado = evento.target.closest("[data-id-disponibilidad]");
  if (!botonEstado) return;

  const id = Number(botonEstado.dataset.idDisponibilidad); // dataset siempre es texto
  const producto = buscarEnLista(id);
  botonEstado.disabled = true;

  try {
    const actualizado = await modificarProducto(id, { disponible: !estaMarcadoDisponible(producto) });
    reemplazarEnLista(actualizado);
    mostrarAviso(crearMensajeDisponibilidad(actualizado));
  } catch (error) {
    botonEstado.disabled = false;
    mostrarAviso(error.message, "error");
  }
}

cuerpoTabla.addEventListener("click", manejarClicDisponibilidad);
