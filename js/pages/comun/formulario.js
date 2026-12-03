// DOM compartido por registrar y editar: leer, rellenar y mostrar errores del formulario.
const formulario = document.querySelector(".formulario");
const contenedorVistaPrevia = document.getElementById("vista-previa");
const TEXTO_VISTA_PREVIA = "La vista previa del código aparecerá cuando el código sea válido.";

// Relaciona cada dato del producto con el id de su campo en el HTML.
const IDS_CAMPOS = {
  codigoBarras: "codigo",
  nombre: "nombre",
  categoria: "categoria",
  descripcion: "descripcion",
  precio: "precio",
  cantidad: "cantidad",
  stockMinimo: "minimo",
  unidadMedida: "unidad",
  fechaVencimiento: "vencimiento",
  proveedor: "proveedor",
};

function leerTexto(idCampo) {
  return document.getElementById(idCampo).value.trim();
}

function leerNumero(idCampo) {
  const texto = leerTexto(idCampo);
  return texto === "" ? null : Number(texto);
}

function leerDatosFormulario() {
  return {
    codigoBarras: leerTexto(IDS_CAMPOS.codigoBarras),
    nombre: leerTexto(IDS_CAMPOS.nombre),
    categoria: leerTexto(IDS_CAMPOS.categoria),
    descripcion: leerTexto(IDS_CAMPOS.descripcion),
    precio: leerNumero(IDS_CAMPOS.precio),
    cantidad: leerNumero(IDS_CAMPOS.cantidad),
    stockMinimo: leerNumero(IDS_CAMPOS.stockMinimo) ?? 0,
    unidadMedida: leerTexto(IDS_CAMPOS.unidadMedida),
    fechaVencimiento: leerTexto(IDS_CAMPOS.fechaVencimiento),
    proveedor: leerTexto(IDS_CAMPOS.proveedor),
    imagen: obtenerImagenSeleccionada(),
  };
}

function rellenarFormulario(producto) {
  Object.entries(IDS_CAMPOS).forEach(([claveDato, idCampo]) => {
    document.getElementById(idCampo).value = producto[claveDato] ?? "";
  });
  establecerImagenSeleccionada(producto.imagen ?? "");
}

// Pone el mensaje debajo del campo. Si el campo no está en el formulario,
// devuelve false para que el mensaje se muestre arriba como aviso.
function mostrarError(claveCampo, mensaje) {
  const entrada = document.getElementById(IDS_CAMPOS[claveCampo] ?? claveCampo);
  if (!entrada) return false;
  mostrarErrorEnCampo(entrada, mensaje);
  return true;
}

// errores = { codigoBarras: "...", precio: "..." } tal como lo manda la API
function mostrarErrores(errores) {
  const sinCampo = Object.entries(errores)
    .filter(([claveCampo, mensaje]) => !mostrarError(claveCampo, mensaje))
    .map(([, mensaje]) => mensaje);
  if (sinCampo.length > 0) mostrarAviso(sinCampo.join(" "), "error");
}

// Maneja cualquier error de la API en un formulario:
// 400 con errores por campo -> debajo de cada campo; lo demás -> aviso rojo arriba.
function mostrarErrorDeApi(error) {
  const tieneErroresPorCampo = Object.keys(error.errores ?? {}).length > 0;
  if (tieneErroresPorCampo) {
    mostrarErrores(error.errores);
    mostrarAviso("Revisa los campos marcados en rojo.", "error");
    document.querySelector(".campo--error input, .campo--error select")?.focus();
  } else {
    mostrarAviso(error.message, "error");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Evita que se envíe dos veces mientras se espera a la API
function bloquearEnvio(bloqueado, texto) {
  const boton = formulario.querySelector("button[type=submit]");
  boton.disabled = bloqueado;
  boton.textContent = texto;
}

function actualizarVistaPrevia() {
  const codigoBarras = leerTexto(IDS_CAMPOS.codigoBarras);
  if (esEan13Valido(codigoBarras)) {
    contenedorVistaPrevia.innerHTML = generarSvgEan13(codigoBarras);
  } else {
    contenedorVistaPrevia.textContent = TEXTO_VISTA_PREVIA;
  }
}

document.getElementById(IDS_CAMPOS.codigoBarras).addEventListener("input", actualizarVistaPrevia);