import { apiRequest } from './api.js'

// ── Categorías ───────────────────────────────────────────────────────────────
// Público: solo activas. Con incluirInactivos=true requiere token de administrador.
export function obtenerCategorias(incluirInactivos = false) {
  const query = incluirInactivos ? '?incluirInactivos=true' : ''
  return apiRequest(`/categorias${query}`, 'GET', null, incluirInactivos)
}

const cuerpoCategoria = (c) => ({ nombre: c.nombre.trim(), descripcion: c.descripcion.trim(), activa: Boolean(c.activa) })

export function crearCategoria(categoria) {
  return apiRequest('/categorias', 'POST', cuerpoCategoria(categoria), true)
}

// PUT → 204 (se envía el objeto completo)
export function actualizarCategoria(id, categoria) {
  return apiRequest(`/categorias/${id}`, 'PUT', cuerpoCategoria(categoria), true)
}

// DELETE → 204 (desactiva, no borra)
export function desactivarCategoria(id) {
  return apiRequest(`/categorias/${id}`, 'DELETE', null, true)
}

// ── Productos ────────────────────────────────────────────────────────────────
export function obtenerProductos(categoriaId = '', buscar = '', incluirInactivos = false) {
  const params = new URLSearchParams()
  if (categoriaId) params.set('categoriaId', categoriaId)
  if (buscar.trim()) params.set('buscar', buscar.trim())
  if (incluirInactivos) params.set('incluirInactivos', 'true')
  const query = params.toString()
  return apiRequest(`/productos${query ? `?${query}` : ''}`, 'GET', null, incluirInactivos)
}

export function obtenerProducto(id) {
  return apiRequest(`/productos/${id}`)
}

// Los formularios entregan texto: precio, stock y categoriaId se convierten a número.
const cuerpoProducto = (p) => ({
  nombre: p.nombre.trim(),
  descripcion: p.descripcion.trim(),
  precio: Number(p.precio),
  stock: Number(p.stock),
  imagenUrl: p.imagenUrl.trim(),
  categoriaId: Number(p.categoriaId),
  activo: Boolean(p.activo),
})

export function crearProducto(producto) {
  return apiRequest('/productos', 'POST', cuerpoProducto(producto), true)
}

// PUT → 204 (se envía el objeto completo)
export function actualizarProducto(id, producto) {
  return apiRequest(`/productos/${id}`, 'PUT', cuerpoProducto(producto), true)
}

// DELETE → 204 (desactiva, no borra)
export function desactivarProducto(id) {
  return apiRequest(`/productos/${id}`, 'DELETE', null, true)
}
