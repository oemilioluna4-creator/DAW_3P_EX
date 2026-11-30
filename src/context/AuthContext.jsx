import { createContext, useContext, useEffect, useState } from 'react'
import { onSesionExpirada } from '../services/api.js'
import { iniciarSesion } from '../services/authService.js'
import { ROLES } from '../utils.js'

// Sesión global: usuario autenticado, login, logout y actualización de datos.
// El token y el usuario se guardan en localStorage para conservar la sesión al recargar.
const AuthContext = createContext(null)

function leerUsuarioGuardado() {
  try {
    if (!localStorage.getItem('token')) return null
    return JSON.parse(localStorage.getItem('usuario'))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(leerUsuarioGuardado)

  // Si la API responde 401 en una ruta protegida, se cierra la sesión local.
  useEffect(() => {
    onSesionExpirada(() => setUsuario(null))
  }, [])

  async function login(email, password) {
    const datos = await iniciarSesion(email, password)
    localStorage.setItem('token', datos.access_token)
    localStorage.setItem('usuario', JSON.stringify(datos.usuario))
    setUsuario(datos.usuario)
    return datos.usuario
  }

  function logout() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
    setUsuario(null)
  }

  function guardarUsuario(actualizado) {
    localStorage.setItem('usuario', JSON.stringify(actualizado))
    setUsuario(actualizado)
  }

  const valor = {
    usuario,
    esCliente: usuario?.rol === ROLES.CLIENTE,
    esAdmin: usuario?.rol === ROLES.ADMIN,
    login,
    logout,
    guardarUsuario,
  }
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}
