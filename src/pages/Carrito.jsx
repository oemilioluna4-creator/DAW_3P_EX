import { useState } from 'react'
import { Link } from 'react-router-dom'
import Estado, { Aviso } from '../components/Estado.jsx'
import { useCarrito } from '../context/CarritoContext.jsx'
import { dinero, IMAGEN_VACIA } from '../utils.js'

export default function Carrito() {
  const { carrito, cargando, error, cambiarCantidad, quitar, recargar } = useCarrito()
  const [mensaje, setMensaje] = useState(null)
  const [ocupadoId, setOcupadoId] = useState(null)

  // Cambiar cantidad / eliminar: se usa item.id (NO productoId) y el carrito se actualiza con la respuesta.
  async function ejecutar(item, accion) {
    setOcupadoId(item.id)
    setMensaje(null)
    try {
      await accion()
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message })
    } finally {
      setOcupadoId(null)
    }
  }

  const hayNoDisponibles = carrito.items.some((i) => !i.disponible)

  return (
    <div className="pagina">
      <h1>Tu carrito</h1>
      <Aviso mensaje={mensaje} />

      <Estado
        cargando={cargando}
        error={error}
        vacio={carrito.items.length === 0}
        textoVacio="Tu carrito está vacío."
        onReintentar={recargar}
      >
        <div className="dos-columnas">
          <ul className="lista">
            {carrito.items.map((item) => (
              <li key={item.id} className="item">
                <img
                  src={item.imagenUrl || IMAGEN_VACIA}
                  alt={item.nombre}
                  onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = IMAGEN_VACIA }}
                />
                <div className="item__info">
                  <strong>{item.nombre}</strong>
                  <span>{dinero(item.precioUnitario)} c/u</span>
                  {!item.disponible && (
                    <span className="texto-error">
                      Sin existencias suficientes (disponibles: {item.stockDisponible}). Ajusta la cantidad o elimínalo.
                    </span>
                  )}
                </div>
                <div className="fila">
                  <button
                    className="btn btn--claro"
                    aria-label="Disminuir cantidad"
                    disabled={ocupadoId === item.id || item.cantidad <= 1}
                    onClick={() => ejecutar(item, () => cambiarCantidad(item.id, item.cantidad - 1))}
                  >−</button>
                  <span>{item.cantidad}</span>
                  <button
                    className="btn btn--claro"
                    aria-label="Aumentar cantidad"
                    disabled={ocupadoId === item.id || item.cantidad >= item.stockDisponible}
                    onClick={() => ejecutar(item, () => cambiarCantidad(item.id, item.cantidad + 1))}
                  >+</button>
                </div>
                <strong>{dinero(item.subtotal)}</strong>
                <button
                  className="btn btn--claro"
                  disabled={ocupadoId === item.id}
                  onClick={() => ejecutar(item, () => quitar(item.id))}
                >Eliminar</button>
              </li>
            ))}
          </ul>

          <aside className="resumen">
            <h2>Resumen</h2>
            <p><span>Subtotal</span><span>{dinero(carrito.subtotal)}</span></p>
            <p><span>Envío</span><span>{carrito.costoEnvio === 0 ? 'Gratis' : dinero(carrito.costoEnvio)}</span></p>
            <p className="resumen__total"><span>Total</span><span>{dinero(carrito.total)}</span></p>
            {hayNoDisponibles ? (
              <button className="btn" disabled>Proceder al pago</button>
            ) : (
              <Link className="btn" to="/checkout">Proceder al pago</Link>
            )}
          </aside>
        </div>
      </Estado>
    </div>
  )
}
