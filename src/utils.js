// Constantes, formato y validaciones compartidas.

export const NOMBRE_TIENDA = 'Mi Tienda' // cambiar cuando se defina la temática

// Valores exactos del contrato (respetar mayúsculas)
export const ROLES = { CLIENTE: 'Cliente', ADMIN: 'Administrador' }
export const ESTADOS_PEDIDO = ['Pendiente', 'Pagado', 'Enviado', 'Entregado', 'Cancelado']
export const SIGUIENTES_ESTADOS = {
  Pendiente: ['Pagado', 'Cancelado'],
  Pagado: ['Enviado', 'Cancelado'],
  Enviado: ['Entregado'],
  Entregado: [],
  Cancelado: [],
}
export const METODOS_PAGO = [
  { valor: 'Tarjeta', etiqueta: 'Tarjeta' },
  { valor: 'Transferencia', etiqueta: 'Transferencia' },
  { valor: 'ContraEntrega', etiqueta: 'Pago contra entrega' },
]

export const dinero = (n) => Number(n).toLocaleString('es-MX', { style: 'currency', currency: 'MXN' })
export const fecha = (iso) => new Date(iso).toLocaleString('es-MX', { dateStyle: 'medium', timeStyle: 'short' })

// Imagen de reemplazo cuando un producto no tiene imagen o la URL falla
export const IMAGEN_VACIA =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='400' height='300' fill='%23e5e7eb'/%3E%3Ctext x='200' y='155' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%236b7280'%3ESin imagen%3C/text%3E%3C/svg%3E"

// ── Validaciones: devuelven { campo: 'mensaje' }; objeto vacío = válido ──────
const vacio = (v) => String(v ?? '').trim() === ''
const correoValido = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(v).trim())

function obligatorios(valores, campos) {
  const errores = {}
  for (const campo of campos) if (vacio(valores[campo])) errores[campo] = 'Este campo es obligatorio.'
  return errores
}

export function validarLogin(v) {
  const errores = obligatorios(v, ['email', 'password'])
  if (!errores.email && !correoValido(v.email)) errores.email = 'Escribe un correo válido.'
  return errores
}

export function validarPerfil(v) {
  const errores = obligatorios(v, ['nombre', 'apellidos', 'email', 'telefono'])
  if (!errores.email && !correoValido(v.email)) errores.email = 'Escribe un correo válido.'
  return errores
}

export function validarRegistro(v) {
  const errores = { ...validarPerfil(v), ...obligatorios(v, ['password', 'confirmarPassword']) }
  if (!errores.confirmarPassword && v.password !== v.confirmarPassword) {
    errores.confirmarPassword = 'Las contraseñas no coinciden.'
  }
  return errores
}

export function validarDireccion(v) {
  return obligatorios(v, ['calle', 'numeroExterior', 'colonia', 'ciudad', 'estado', 'codigoPostal'])
}

export function validarCategoria(v) {
  return obligatorios(v, ['nombre', 'descripcion'])
}

export function validarProducto(v) {
  const errores = obligatorios(v, ['nombre', 'descripcion', 'categoriaId', 'imagenUrl', 'precio', 'stock'])
  if (!errores.precio && !(Number(v.precio) > 0)) errores.precio = 'El precio debe ser mayor que 0.'
  if (!errores.stock && !(Number.isInteger(Number(v.stock)) && Number(v.stock) >= 0)) {
    errores.stock = 'El stock debe ser un entero de 0 en adelante.'
  }
  if (!errores.imagenUrl && !/^https?:\/\/\S+$/i.test(v.imagenUrl.trim())) {
    errores.imagenUrl = 'Escribe una URL válida que empiece con http:// o https://.'
  }
  return errores
}
