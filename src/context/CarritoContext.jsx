import { createContext, useContext, useEffect, useState } from 'react'
import { actualizarItem, agregarItem, eliminarItem, obtenerCarrito } from '../services/carritoService.js'
import { useAuth } from './AuthContext.jsx'

// Carrito global. Vive en la API; aquí solo se guarda la última respuesta para mostrarla.
// Los importes (subtotal, envío, total) los calcula la API.
const CarritoContext = createContext(null)

const VACIO = { items: [], cantidadTotal: 0, subtotal: 0, costoEnvio: 0, total: 0 }

export function CarritoProvider({ children }) {
  const { usuario, esCliente } = useAuth()
  const [carrito, setCarrito] = useState(VACIO)
  const [cargando, setCargando] = useState(esCliente)
  const [error, setError] = useState('')

  // Al iniciar sesión como cliente se consulta su carrito; al salir se limpia.
  useEffect(() => {
    if (!esCliente) {
      setCarrito(VACIO)
      setCargando(false)
      return undefined
    }
    let vigente = true
    setCargando(true)
    setError('')
    obtenerCarrito()
      .then((datos) => vigente && setCarrito(datos))
      .catch((e) => vigente && setError(e.message))
      .finally(() => vigente && setCargando(false))
    return () => {
      vigente = false
    }
  }, [esCliente, usuario?.id])

  // Cada operación devuelve el carrito completo actualizado.
  const agregar = async (productoId, cantidad = 1) => setCarrito(await agregarItem(productoId, cantidad))
  const cambiarCantidad = async (itemId, cantidad) => setCarrito(await actualizarItem(itemId, cantidad))
  const quitar = async (itemId) => setCarrito(await eliminarItem(itemId))
  const recargar = async () => setCarrito(await obtenerCarrito())

  const valor = {
    carrito,
    cantidadTotal: carrito.cantidadTotal, // el contador del Header usa cantidadTotal, no items.length
    cargando,
    error,
    agregar,
    cambiarCantidad,
    quitar,
    recargar,
  }
  return <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
}

export function useCarrito() {
  return useContext(CarritoContext)
}
