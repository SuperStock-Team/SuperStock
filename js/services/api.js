// ============================================================
//  pedirApi: la función base que usan todos los servicios.
//  Hace el fetch, agrega el token y convierte la respuesta.
//  Así cada servicio (auth, productos) no repite este código.
// ============================================================

// Error con más información que un Error normal:
//   estado  -> código HTTP (400, 401, 404...). 0 si no hubo conexión.
//   errores -> { campo: "mensaje" } cuando la API responde errores por campo
class ErrorApi extends Error {
  constructor(mensaje, estado, errores = {}) {
    super(mensaje);
    this.estado = estado;
    this.errores = errores;
  }
}

async function pedirApi(ruta, { metodo = "GET", datos, conToken = false } = {}) {
  const encabezados = {};
  if (datos !== undefined) encabezados["Content-Type"] = "application/json";
  if (conToken) encabezados["Authorization"] = "Bearer " + obtenerToken();

  let respuesta;
  try {
    respuesta = await fetch(API_URL + ruta, {
      method: metodo,
      headers: encabezados,
      body: datos === undefined ? undefined : JSON.stringify(datos),
    });
  } catch {
    // fetch solo falla así cuando no hay conexión (API apagada, sin internet, CORS)
    throw new ErrorApi("No se pudo conectar con el servidor. ¿Está encendida la API?", 0);
  }

  // 204 No Content: todo bien pero no hay cuerpo que leer (ej. DELETE)
  if (respuesta.status === 204) return null;

  const cuerpo = await respuesta.json().catch(() => ({}));

  // 401 en una petición con token = el token venció o no es válido:
  // cerramos la sesión y volvemos al login con un aviso.
  if (respuesta.status === 401 && conToken) {
    cerrarSesion();
    window.location.replace("index.html?sesion=vencida");
    throw new ErrorApi("Tu sesión venció. Vuelve a iniciar sesión.", 401);
  }

  if (!respuesta.ok) {
    const mensaje = cuerpo.error ?? "Revisa los datos del formulario.";
    throw new ErrorApi(mensaje, respuesta.status, cuerpo.errores ?? {});
  }

  return cuerpo;
}
