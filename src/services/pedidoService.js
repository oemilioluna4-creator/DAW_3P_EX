import { apiRequest } from './api.js'

// ── Cliente ──────────────────────────────────────────────────────────────────
// Solo se envían direccionId y metodoPago: la API toma el carrito y calcula todo.
export function crearPedido(direccionId, metodoPago) {
  return apiRequest('/pedidos', 'POST', { direccionId: Number(direccionId), metodoPago }, true)
}

export function obtenerPedidos() {
  return apiRequest('/pedidos', 'GET', null, true)
}

// PUT → 204. Solo si el pedido está "Pendiente"
export function cancelarPedido(id) {
  return apiRequest(`/pedidos/${id}/cancelar`, 'PUT', null, true)
}

// ── Administrador ────────────────────────────────────────────────────────────
// `estado` vacío = todos. Respetar mayúsculas: Pendiente, Pagado, Enviado, Entregado, Cancelado
export function obtenerPedidosAdmin(estado = '') {
  const query = estado ? `?estado=${encodeURIComponent(estado)}` : ''
  return apiRequest(`/admin/pedidos${query}`, 'GET', null, true)
}

// PUT → 204
export function cambiarEstadoPedido(id, estado) {
  return apiRequest(`/admin/pedidos/${id}/estado`, 'PUT', { estado }, true)
}

// Las cifras las calcula la API (no se calculan en React)
export function obtenerResumen() {
  return apiRequest('/admin/resumen', 'GET', null, true)
}
