// ============================================================
//  Sesión: guarda y borra el token en localStorage.
//  Es el ÚNICO dato que la página guarda en el navegador;
//  los productos ahora viven en la API (MySQL).
// ============================================================

const CLAVE_TOKEN = "superstock_token";
const CLAVE_USUARIO = "superstock_usuario";

function guardarSesion(token, usuario) {
  localStorage.setItem(CLAVE_TOKEN, token);
  localStorage.setItem(CLAVE_USUARIO, JSON.stringify(usuario));
}

function obtenerToken() {
  return localStorage.getItem(CLAVE_TOKEN);
}

function obtenerUsuario() {
  const texto = localStorage.getItem(CLAVE_USUARIO);
  return texto === null ? null : JSON.parse(texto);
}

function cerrarSesion() {
  localStorage.removeItem(CLAVE_TOKEN);
  localStorage.removeItem(CLAVE_USUARIO);
}

// Lee la fecha de vencimiento (exp) que viene dentro del token.
// El token tiene 3 partes separadas por puntos; la del medio es el contenido.
function tokenVencido(token) {
  try {
    const contenido = JSON.parse(atob(token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
    return Date.now() >= contenido.exp * 1000; // exp viene en segundos
  } catch {
    return true; // si no se puede leer, lo tratamos como vencido
  }
}

function haySesion() {
  const token = obtenerToken();
  if (token === null) return false;
  if (tokenVencido(token)) {
    cerrarSesion();
    return false;
  }
  return true;
}

// Para las páginas privadas: si no hay sesión, devuelve al login.
function exigirSesion() {
  if (!haySesion()) {
    window.location.replace("index.html");
  }
}
