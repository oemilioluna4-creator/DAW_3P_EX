import { apiRequest } from './api.js'

// Solo rol Cliente. Solo se envían las propiedades del contrato.
const cuerpoDireccion = (d) => ({
  calle: d.calle.trim(),
  numeroExterior: d.numeroExterior.trim(),
  numeroInterior: (d.numeroInterior ?? '').trim(),
  colonia: d.colonia.trim(),
  ciudad: d.ciudad.trim(),
  estado: d.estado.trim(),
  codigoPostal: d.codigoPostal.trim(),
  referencias: (d.referencias ?? '').trim(),
  predeterminada: Boolean(d.predeterminada),
})

export function obtenerDirecciones() {
  return apiRequest('/direcciones', 'GET', null, true)
}

export function crearDireccion(direccion) {
  return apiRequest('/direcciones', 'POST', cuerpoDireccion(direccion), true)
}

// PUT → 204
export function actualizarDireccion(id, direccion) {
  return apiRequest(`/direcciones/${id}`, 'PUT', cuerpoDireccion(direccion), true)
}

// DELETE → 204
export function eliminarDireccion(id) {
  return apiRequest(`/direcciones/${id}`, 'DELETE', null, true)
}
