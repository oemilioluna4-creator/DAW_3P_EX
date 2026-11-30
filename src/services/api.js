// Cliente HTTP único: todas las peticiones de la app pasan por apiRequest.
// La URL base viene de VITE_API_URL (archivo .env).
const API_URL = import.meta.env.VITE_API_URL

// AuthContext registra aquí qué hacer cuando el token ya no es válido (401).
let alExpirarSesion = null
export function onSesionExpirada(funcion) {
  alExpirarSesion = funcion
}

function mensajeDeError(status, data) {
  if (data?.detail) return data.detail
  if (data?.errors) {
    const primero = Object.values(data.errors).flat()[0]
    if (primero) return primero
  }
  const porEstado = {
    400: 'Los datos enviados no son válidos.',
    401: 'Credenciales incorrectas o sesión expirada.',
    403: 'Acceso denegado: no tienes permisos para esta acción.',
    404: 'No se encontró el recurso solicitado.',
    409: 'La operación no se pudo completar por un conflicto.',
    500: 'Error interno del servidor.',
  }
  return porEstado[status] ?? `Error HTTP ${status}`
}

/**
 * @param endpoint      Ruta sin "/api", por ejemplo "/productos?categoriaId=1"
 * @param method        GET | POST | PUT | DELETE
 * @param body          Objeto a enviar como JSON (o null)
 * @param requiereToken true para rutas protegidas (envía Authorization: Bearer)
 * @returns             El JSON de la respuesta, o null si la API respondió 204
 */
export async function apiRequest(endpoint, method = 'GET', body = null, requiereToken = false) {
  const headers = {}
  if (body !== null) headers['Content-Type'] = 'application/json'
  if (requiereToken) {
    const token = localStorage.getItem('token')
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let respuesta
  try {
    respuesta = await fetch(`${API_URL}${endpoint}`, {
      method,
      headers,
      body: body !== null ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('No se pudo conectar con el servidor.')
  }

  if (respuesta.status === 204) return null // 204 no trae cuerpo: no se llama a .json()

  const data = await respuesta.json().catch(() => null)
  if (respuesta.ok) return data

  if (respuesta.status === 401 && requiereToken) {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    if (alExpirarSesion) alExpirarSesion()
  }
  throw new Error(mensajeDeError(respuesta.status, data))
}
