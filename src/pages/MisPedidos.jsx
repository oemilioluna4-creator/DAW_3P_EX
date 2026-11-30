import { useState } from 'react'
import Estado, { Aviso } from '../components/Estado.jsx'
import useFetch from '../hooks/useFetch.js'
import { cancelarPedido, obtenerPedidos } from '../services/pedidoService.js'
import { dinero, fecha } from '../utils.js'

export default function MisPedidos() {
  const { datos, cargando, error, recargar } = useFetch(() => obtenerPedidos(), [])
  const [abiertoId, setAbiertoId] = useState(null) // pedido con el detalle desplegado
  const [mensaje, setMensaje] = useState(null)

  const pedidos = datos ?? []

  async function cancelar(pedido) {
    if (!window.confirm('¿Seguro que quieres cancelar este pedido?')) return
    try {
      await cancelarPedido(pedido.id) // 204: sin cuerpo
      setMensaje({ tipo: 'exito', texto: 'El pedido fue cancelado.' })
      recargar() // después de un 204 se consulta de nuevo
    } catch (e) {
      setMensaje({ tipo: 'error', texto: e.message })
    }
  }

  return (
    <div className="pagina">
      <h1>Mis pedidos</h1>
      <Aviso mensaje={mensaje} />

      <Estado
        cargando={cargando}
        error={error}
        vacio={pedidos.length === 0}
        textoVacio="Aún no tienes pedidos."
        onReintentar={recargar}
      >
        <ul className="lista">
          {pedidos.map((p) => (
            <li key={p.id} className="panel">
              <div className="fila fila--entre">
                <div>
                  <strong>Pedido {p.folio.slice(0, 8).toUpperCase()}</strong>
                  <p className="texto-suave">{fecha(p.fecha)}</p>
                </div>
                <span className={`etiqueta etiqueta--${p.estado.toLowerCase()}`}>{p.estado}</span>
                <strong>{dinero(p.total)}</strong>
                <div className="fila">
                  <button className="btn btn--claro" onClick={() => setAbiertoId(abiertoId === p.id ? null : p.id)}>
                    {abiertoId === p.id ? 'Ocultar detalle' : 'Ver detalle'}
                  </button>
                  {p.estado === 'Pendiente' && (
                    <button className="btn btn--claro" onClick={() => cancelar(p)}>Cancelar pedido</button>
                  )}
                </div>
              </div>

              {abiertoId === p.id && (
                <div className="detalle-pedido">
                  <p>Enviado a: {p.direccionEnvio}</p>
                  <p>Método de pago: {p.metodoPago}</p>
                  <div className="tabla">
                    <table>
                      <thead>
                        <tr><th>Artículo</th><th>Precio</th><th>Cant.</th><th>Subtotal</th></tr>
                      </thead>
                      <tbody>
                        {p.detalles.map((d) => (
                          <tr key={d.id}>
                            <td>{d.nombreProducto}</td>
                            <td>{dinero(d.precioUnitario)}</td>
                            <td>{d.cantidad}</td>
                            <td>{dinero(d.subtotal)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <p>Subtotal: {dinero(p.subtotal)} · Envío: {p.costoEnvio === 0 ? 'Gratis' : dinero(p.costoEnvio)} · <strong>Total: {dinero(p.total)}</strong></p>
                </div>
              )}
            </li>
          ))}
        </ul>
      </Estado>
    </div>
  )
}
