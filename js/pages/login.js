// ============================================================
//  index.html: DOM y eventos del login y del registro.
//  Usa auth.service.js para hablar con la API y
//  errores-campo.js para pintar cada error debajo de su campo.
// ============================================================

// Si ya hay sesión abierta, no tiene sentido mostrar el login
if (haySesion()) {
  window.location.replace("app.html");
}

const formularioLogin = document.getElementById("formulario-login");
const formularioRegistro = document.getElementById("formulario-registro");
const pestanaLogin = document.getElementById("pestana-login");
const pestanaRegistro = document.getElementById("pestana-registro");
const avisoError = document.getElementById("aviso-error");

// ---------- cambiar entre "Iniciar sesión" y "Crear cuenta" ----------

function mostrarFormulario(cual) {
  const esLogin = cual === "login";
  formularioLogin.hidden = !esLogin;
  formularioRegistro.hidden = esLogin;
  pestanaLogin.classList.toggle("pestana--activa", esLogin);
  pestanaRegistro.classList.toggle("pestana--activa", !esLogin);
  pestanaLogin.setAttribute("aria-selected", esLogin);
  pestanaRegistro.setAttribute("aria-selected", !esLogin);
  ocultarAvisoError();
  limpiarErrores();
}

pestanaLogin.addEventListener("click", () => mostrarFormulario("login"));
pestanaRegistro.addEventListener("click", () => mostrarFormulario("registro"));

// ---------- mensajes ----------

function mostrarAvisoError(texto) {
  avisoError.textContent = texto;
  avisoError.hidden = false;
}

function ocultarAvisoError() {
  avisoError.hidden = true;
}

// La API responde { errores: { email: "...", password: "..." } }.
// Cada clave se busca como "<prefijo>-<campo>" (ej. "login-email").
function mostrarErroresDeApi(errores, prefijo) {
  Object.entries(errores).forEach(([campo, mensaje]) => {
    const entrada = document.getElementById(prefijo + "-" + campo);
    if (entrada) mostrarErrorEnCampo(entrada, mensaje);
  });
}

// Muestra el error que sea: por campo (400), credenciales (401) o conexión (0)
function manejarError(error, prefijo) {
  if (Object.keys(error.errores ?? {}).length > 0) {
    mostrarErroresDeApi(error.errores, prefijo);
  } else {
    mostrarAvisoError(error.message);
  }
}

function bloquearBoton(formulario, bloqueado, texto) {
  const boton = formulario.querySelector("button[type=submit]");
  boton.disabled = bloqueado;
  boton.textContent = texto;
}

function leer(id) {
  return document.getElementById(id).value.trim();
}

// ---------- iniciar sesión ----------

async function manejarLogin(evento) {
  evento.preventDefault();
  limpiarErrores();
  ocultarAvisoError();
  bloquearBoton(formularioLogin, true, "Ingresando…");

  try {
    await iniciarSesion(leer("login-email"), document.getElementById("login-password").value);
    window.location.href = "app.html";
  } catch (error) {
    manejarError(error, "login");
    bloquearBoton(formularioLogin, false, "Iniciar sesión");
  }
}

// ---------- crear cuenta ----------

async function manejarRegistro(evento) {
  evento.preventDefault();
  limpiarErrores();
  ocultarAvisoError();

  const email = leer("registro-email");
  const password = document.getElementById("registro-password").value;
  const confirmacion = document.getElementById("registro-confirmacion").value;

  // Esta revisión solo existe en la página: la API no recibe la confirmación
  if (password !== confirmacion) {
    mostrarErrorEnCampo(document.getElementById("registro-confirmacion"), "Las contraseñas no coinciden.");
    return;
  }

  bloquearBoton(formularioRegistro, true, "Creando cuenta…");
  try {
    await registrarUsuario(email, password);
    await iniciarSesion(email, password); // entra de una vez con la cuenta nueva
    guardarAviso("¡Bienvenido! Tu cuenta se creó correctamente.");
    window.location.href = "app.html";
  } catch (error) {
    manejarError(error, "registro");
    bloquearBoton(formularioRegistro, false, "Crear cuenta");
  }
}

// Si llegamos aquí porque el token venció (api.js manda ?sesion=vencida)
if (new URLSearchParams(window.location.search).get("sesion") === "vencida") {
  mostrarAvisoError("Tu sesión venció. Vuelve a iniciar sesión.");
}

formularioLogin.addEventListener("submit", manejarLogin);
formularioRegistro.addEventListener("submit", manejarRegistro);
