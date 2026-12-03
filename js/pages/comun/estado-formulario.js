// Radios "Activo / Inactivo" del formulario de editar (campo disponible).
const radioActivo = document.getElementById("estado-activo");
const radioInactivo = document.getElementById("estado-inactivo");
const claveEstadoElegido =
  "superstock_estado_elegido_" + new URLSearchParams(window.location.search).get("id");

function leerEstadoActivo() {
  return radioActivo.checked;
}

function seRecargoLaPagina() {
  const navegacion = performance.getEntriesByType("navigation")[0];
  return navegacion !== undefined && navegacion.type === "reload";
}

// Guarda la opción elegida en esta pestaña, para conservarla si se recarga la página.
function recordarEstadoElegido() {
  sessionStorage.setItem(claveEstadoElegido, radioActivo.checked ? "activo" : "inactivo");
}

// Al recargar manda lo que el usuario dejó marcado; al abrir, el estado guardado del producto
// (los productos que nunca se han cambiado están activos por defecto).
function calcularEstadoInicialActivo(producto) {
  const estadoRecordado = seRecargoLaPagina() ? sessionStorage.getItem(claveEstadoElegido) : null;
  return estadoRecordado === null ? estaMarcadoDisponible(producto) : estadoRecordado === "activo";
}

function mostrarEstadoActivo(producto) {
  const estaActivo = calcularEstadoInicialActivo(producto);
  radioActivo.checked = estaActivo;
  radioInactivo.checked = !estaActivo;
  recordarEstadoElegido();
}

radioActivo.addEventListener("change", recordarEstadoElegido);
radioInactivo.addEventListener("change", recordarEstadoElegido);