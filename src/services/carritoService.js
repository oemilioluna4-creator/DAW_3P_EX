import { apiRequest } from './api.js'

// Solo rol Cliente. Todas devuelven el carrito completo y actualizado.
export function obtenerCarrito() {
  return apiRequest('/carrito', 'GET', null, true)
}

// Suma la cantidad a la que ya existía
export function agregarItem(productoId, cantidad) {
  return apiRequest('/carrito/items', 'POST', { productoId: Number(productoId), cantidad: Number(cantidad) }, true)
}

// Reemplaza la cantidad. OJO: `itemId` es item.id, NO productoId
export function actualizarItem(itemId, cantidad) {
  return apiRequest(`/carrito/items/${itemId}`, 'PUT', { cantidad: Number(cantidad) }, true)
}

export function eliminarItem(itemId) {
  return apiRequest(`/carrito/items/${itemId}`, 'DELETE', null, true)
}
