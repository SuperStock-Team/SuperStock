// ============================================================
//  Encabezado de las páginas privadas (app.html, registrar,
//  editar y detalle). Se carga en el <head>, ANTES de mostrar
//  la página, para sacar al usuario si no ha iniciado sesión.
// ============================================================

exigirSesion();

document.addEventListener("DOMContentLoaded", () => {
  const usuario = obtenerUsuario();
  const etiquetaUsuario = document.getElementById("usuario-actual");
  if (usuario && etiquetaUsuario) {
    etiquetaUsuario.textContent = usuario.email;
    etiquetaUsuario.title = "Rol: " + usuario.rol;
  }

  document.getElementById("cerrar-sesion").addEventListener("click", () => {
    cerrarSesion(); // borra el token del localStorage
    window.location.replace("index.html");
  });
});
