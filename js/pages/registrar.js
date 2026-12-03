// registrar-producto.html: envía el formulario a la API (POST /productos).
// Ya no se valida aquí: la API revisa los datos y, si algo está mal,
// responde 400 con un error por campo que se pinta debajo de cada input.

async function manejarEnvioRegistro(evento) {
  evento.preventDefault();
  limpiarErrores();
  ocultarAviso();
  bloquearEnvio(true, "Guardando…");

  const datos = leerDatosFormulario();

  try {
    await crearProducto(datos);
    guardarAviso("Producto «" + datos.nombre + "» añadido correctamente.");
    window.location.href = "app.html";
  } catch (error) {
    mostrarErrorDeApi(error);
    bloquearEnvio(false, "Registrar producto");
  }
}

formulario.addEventListener("submit", manejarEnvioRegistro);
