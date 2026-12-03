// ============================================================
//  Servicio de autenticación: registro e inicio de sesión.
//  Aquí solo van las peticiones (fetch); nada de DOM.
// ============================================================

// POST /registro -> { id, email, rol }
function registrarUsuario(email, password) {
  return pedirApi("/registro", { metodo: "POST", datos: { email, password } });
}

// POST /login -> { token, usuario }
// Si sale bien, guarda la sesión de una vez.
async function iniciarSesion(email, password) {
  const respuesta = await pedirApi("/login", { metodo: "POST", datos: { email, password } });
  guardarSesion(respuesta.token, respuesta.usuario);
  return respuesta.usuario;
}
