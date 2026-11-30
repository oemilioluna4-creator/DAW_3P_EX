import { apiRequest } from './api.js'

// POST /auth/registro → 201 con el usuario (no devuelve token: después hay que iniciar sesión)
export function registrar({ nombre, apellidos, email, telefono, password, confirmarPassword }) {
  return apiRequest('/auth/registro', 'POST', { nombre, apellidos, email, telefono, password, confirmarPassword })
}

// POST /auth/login → { access_token, token_type, expires_in, usuario }
export function iniciarSesion(email, password) {
  return apiRequest('/auth/login', 'POST', { email, password })
}

export function obtenerPerfil() {
  return apiRequest('/auth/perfil', 'GET', null, true)
}

// PUT /auth/perfil → 200 con el usuario actualizado
export function actualizarPerfil({ nombre, apellidos, email, telefono }) {
  return apiRequest('/auth/perfil', 'PUT', { nombre, apellidos, email, telefono }, true)
}
