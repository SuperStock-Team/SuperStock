// Mensajes que aparecen arriba de la página (verde = éxito, rojo = error).
const CLAVE_AVISO = "superstock_aviso";
const DURACION_AVISO_MS = 3500;

// Guarda un mensaje para mostrarlo en la página siguiente (después de redirigir).
function guardarAviso(texto) {
  sessionStorage.setItem(CLAVE_AVISO, texto);
}

let temporizadorAviso = null;

// tipo: "exito" (verde, se oculta solo) o "error" (rojo, se queda hasta el próximo aviso)
function mostrarAviso(texto, tipo = "exito") {
  const elementoAviso = document.getElementById("aviso");
  elementoAviso.textContent = texto;
  elementoAviso.classList.toggle("aviso--error", tipo === "error");
  elementoAviso.hidden = false;
  clearTimeout(temporizadorAviso);
  if (tipo === "exito") {
    temporizadorAviso = setTimeout(() => {
      elementoAviso.hidden = true;
    }, DURACION_AVISO_MS);
  }
}

function ocultarAviso() {
  document.getElementById("aviso").hidden = true;
}

function mostrarAvisoPendiente() {
  const texto = sessionStorage.getItem(CLAVE_AVISO);
  if (texto === null) return;
  sessionStorage.removeItem(CLAVE_AVISO);
  mostrarAviso(texto);
}
