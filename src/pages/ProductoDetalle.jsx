import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import Estado, { Aviso } from '../components/Estado.jsx'
import { useAuth } from '../context/AuthContext.jsx'
import { useCarrito } from '../context/CarritoContext.jsx'
import useFetch from '../hooks/useFetch.js'
import { obtenerProducto } from '../services/catalogoService.js'
import { dinero, IMAGEN_VACIA } from '../utils.js'

export default function ProductoDetalle() {
  const { id } = useParams()
  const { usuario, esAdmin } = useAuth()
  const { agregar } = useCarrito()
  const navigate = useNavigate()
  const { datos: producto, cargando, error, recargar } = useFetch(() => obtenerProducto(id), [id])
  const [cantidad, setCantidad] = useState(1)
  const [mensaje, setMensaje] = useState(null)

  async function agregarAlCarrito() {
    if (!usuario) return navigate('/login', { state: { from: `/producto/${id}` } })
    try {
      await agregar(producto.id, cantidad)
      setMensaje({ tipo: 'exito', texto: 'Producto agregado al carrito.' })
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message })
    }
  }

  const agotado = producto?.stock <= 0

  return (
    <div className="pagina">
      <Link to="/">← Volver al catálogo</Link>
      <Estado cargando={cargando} error={error} vacio={!producto} onReintentar={recargar}>
        {producto && (
          <article className="detalle">
            <img
              src={producto.imagenUrl || IMAGEN_VACIA}
              alt={producto.nombre}
              onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = IMAGEN_VACIA }}
            />
            <div>
              <small>{producto.categoriaNombre}</small>
              <h1>{producto.nombre}</h1>
              <p className="precio">{dinero(producto.precio)}</p>
              <p>{producto.descripcion}</p>
              <p className={agotado ? 'texto-error' : 'texto-suave'}>
                {agotado ? 'Producto agotado' : `${producto.stock} unidades disponibles`}
              </p>

              <div className="fila">
                <input
                  type="number"
                  aria-label="Cantidad"
                  min="1"
                  max={producto.stock}
                  value={cantidad}
                  disabled={agotado || esAdmin}
                  onChange={(e) => setCantidad(Math.min(Math.max(Number(e.target.value) || 1, 1), producto.stock))}
                />
                <button className="btn" disabled={agotado || esAdmin} onClick={agregarAlCarrito}>
                  Agregar al carrito
                </button>
              </div>
              <Aviso mensaje={mensaje} />
            </div>
          </article>
        )}
      </Estado>
    </div>
  )
}
